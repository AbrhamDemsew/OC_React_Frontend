"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, CheckCircle2, XCircle, DollarSign, User, Calendar, FileText, AlertCircle } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import type { Payment, Student } from "@/lib/types"

export function PaymentVerification() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const allPayments = dataStore.getPayments()
  const pendingPayments = allPayments.filter((p) => p.status === "pending")

  const handleSearch = () => {
    const student = dataStore.getStudentByStudentId(searchQuery)
    if (student) {
      setSelectedStudent(student)
      setMessage(null)
    } else {
      setSelectedStudent(null)
      setMessage({ type: "error", text: "Student not found. Please check the Student ID." })
    }
  }

  const handleVerifyPayment = (payment: Payment) => {
    dataStore.updatePayment(payment.id, {
      status: "verified",
      verifiedBy: "Staff Admin",
    })

    const student = dataStore.getStudentById(payment.studentId)
    setMessage({
      type: "success",
      text: `Payment verified for ${student?.firstName} ${student?.lastName} - ${payment.paymentType} (${payment.referenceNumber})`,
    })
    setSelectedPayment(null)
  }

  const handleRejectPayment = (payment: Payment) => {
    dataStore.updatePayment(payment.id, {
      status: "failed",
      verifiedBy: "Staff Admin",
    })

    const student = dataStore.getStudentById(payment.studentId)
    setMessage({
      type: "success",
      text: `Payment rejected for ${student?.firstName} ${student?.lastName} - ${payment.paymentType} (${payment.referenceNumber})`,
    })
    setSelectedPayment(null)
  }

  const getPaymentTypeLabel = (type: string) => {
    switch (type) {
      case "registration":
        return "Registration Fee"
      case "add-drop":
        return "Add/Drop Fee"
      case "late-fee":
        return "Late Fee"
      default:
        return type
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(amount)
  }

  const PaymentCard = ({ payment }: { payment: Payment }) => {
    const student = dataStore.getStudentById(payment.studentId)
    if (!student) return null

    const isSelected = selectedPayment?.id === payment.id

    return (
      <div
        className={`p-4 rounded-lg border-2 transition-colors cursor-pointer ${
          isSelected ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
        }`}
        onClick={() => setSelectedPayment(payment)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={
                  payment.status === "verified" ? "default" : payment.status === "pending" ? "secondary" : "destructive"
                }
              >
                {payment.status}
              </Badge>
              <Badge variant="outline">{getPaymentTypeLabel(payment.paymentType)}</Badge>
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <User className="h-4 w-4" />
                {student.firstName} {student.lastName} ({student.studentId})
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <DollarSign className="h-4 w-4" />
                {formatCurrency(payment.amount)}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Payment Date: {payment.paymentDate}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <FileText className="h-4 w-4" />
                Ref: {payment.referenceNumber}
              </div>
              {payment.verifiedBy && (
                <div className="text-xs text-muted-foreground">Verified by: {payment.verifiedBy}</div>
              )}
            </div>
          </div>

          {payment.status === "pending" && (
            <div className="flex flex-col gap-2">
              <Button
                size="sm"
                variant="default"
                onClick={(e) => {
                  e.stopPropagation()
                  handleVerifyPayment(payment)
                }}
              >
                <CheckCircle2 className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRejectPayment(payment)
                }}
              >
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Payment Verification</h2>
        <p className="text-muted-foreground">Verify student payments for registration and add/drop fees</p>
      </div>

      {message && (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          {message.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      {/* Student Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search Student Payments</CardTitle>
          <CardDescription>Enter student ID to view their payment history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="studentId" className="sr-only">
                Student ID
              </Label>
              <Input
                id="studentId"
                placeholder="Enter Student ID (e.g., 2024-00001)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} className="gap-2">
              <Search className="h-4 w-4" />
              Search
            </Button>
          </div>

          {selectedStudent && (
            <div className="mt-4 p-4 rounded-lg bg-muted">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-foreground">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">ID: {selectedStudent.studentId}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedStudent.program} - Year {selectedStudent.yearLevel}
                  </p>
                </div>
                <Badge variant="secondary">{selectedStudent.status}</Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Student Payment History */}
      {selectedStudent && (
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>
              All payments for {selectedStudent.firstName} {selectedStudent.lastName}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {(() => {
              const studentPayments = dataStore.getPaymentsByStudentId(selectedStudent.id)
              if (studentPayments.length === 0) {
                return (
                  <div className="text-center py-8 text-muted-foreground">
                    <DollarSign className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No payment records found</p>
                  </div>
                )
              }
              return (
                <div className="space-y-3">
                  {studentPayments.map((payment) => (
                    <PaymentCard key={payment.id} payment={payment} />
                  ))}
                </div>
              )
            })()}
          </CardContent>
        </Card>
      )}

      {/* Pending Payments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Pending Payments</span>
            <Badge variant="secondary">{pendingPayments.length}</Badge>
          </CardTitle>
          <CardDescription>Payments awaiting verification</CardDescription>
        </CardHeader>
        <CardContent>
          {pendingPayments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No pending payments</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingPayments.map((payment) => (
                <PaymentCard key={payment.id} payment={payment} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Summary */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Total Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {formatCurrency(pendingPayments.reduce((sum, p) => sum + p.amount, 0))}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{pendingPayments.length} payment(s)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Verified Today</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const today = new Date().toISOString().split("T")[0]
              const verifiedToday = allPayments.filter((p) => p.status === "verified" && p.paymentDate === today)
              return (
                <>
                  <div className="text-2xl font-bold text-foreground">
                    {formatCurrency(verifiedToday.reduce((sum, p) => sum + p.amount, 0))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{verifiedToday.length} payment(s)</p>
                </>
              )
            })()}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Total Verified</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const verified = allPayments.filter((p) => p.status === "verified")
              return (
                <>
                  <div className="text-2xl font-bold text-foreground">
                    {formatCurrency(verified.reduce((sum, p) => sum + p.amount, 0))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{verified.length} payment(s)</p>
                </>
              )
            })()}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

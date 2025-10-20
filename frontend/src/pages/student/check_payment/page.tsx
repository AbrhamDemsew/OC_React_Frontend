"use client"


import { Badge } from "@/components/ui/badge";
import { Calendar, Bell, CheckCircle, AlertCircle } from "lucide-react";
import { HeaderActions } from "@/components/student/header-actions";

const currentMonth = "October 2025";
const paymentStatus = "Paid"; // or "Due"
const notification = paymentStatus === "Paid"
  ? { type: "success", message: `You have successfully paid for ${currentMonth}.` }
  : { type: "warning", message: `Your payment for ${currentMonth} is due. Please pay as soon as possible.` };

const paymentHistory = [
  {
    year: 2025,
    semesters: [
      {
        name: "Semester 1",
        months: [
          { month: "September", status: "Paid" },
          { month: "October", status: paymentStatus },
        ],
      },
      {
        name: "Semester 2",
        months: [
          { month: "March", status: "Paid" },
          { month: "April", status: "Paid" },
        ],
      },
    ],
  },
  {
    year: 2024,
    semesters: [
      {
        name: "Semester 1",
        months: [
          { month: "September", status: "Paid" },
          { month: "October", status: "Paid" },
          { month: "November", status: "Paid" },
        ],
      },
      {
        name: "Semester 2",
        months: [
          { month: "March", status: "Paid" },
          { month: "April", status: "Paid" },
        ],
      },
    ],
  },
];

export default function CheckPaymentPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Check Payment</h1>
          <HeaderActions
            imagePreview={require('@/lib/mock-data').mockStudentProfile.profileImage}
            profile={require('@/lib/mock-data').mockStudentProfile}
            firstName={require('@/lib/mock-data').mockStudentProfile.name.split(" ")[0]}
            lastName={require('@/lib/mock-data').mockStudentProfile.name.split(" ")[1]}
          />
        </div>
        <p className="text-muted-foreground mb-8">View your monthly payment status, payment history, and notifications.</p>

        {/* Notification */}
        <div className={`flex items-center gap-3 mb-6 px-4 py-3 rounded-xl ${notification.type === "success" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
          {notification.type === "success" ? (
            <CheckCircle className="h-6 w-6 text-green-600" />
          ) : (
            <AlertCircle className="h-6 w-6 text-yellow-600" />
          )}
          <span className="font-medium">{notification.message}</span>
        </div>

        {/* Current Month Payment Status */}
        <div className="border rounded-xl bg-background shadow-sm mb-8 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Current Month: {currentMonth}</h2>
            <div className="flex items-center gap-2">
              <Badge variant={paymentStatus === "Paid" ? "success" : "destructive"}>{paymentStatus}</Badge>
              <span className="text-muted-foreground">{paymentStatus === "Paid" ? "Thank you for your payment." : "Payment is due."}</span>
            </div>
          </div>
          <Bell className="h-8 w-8 text-primary" />
        </div>

        {/* Payment History */}
        <div className="border rounded-xl bg-background shadow-sm">
          <div className="bg-[#16b3ac] rounded-t-xl px-6 py-3 flex items-center">
            <Calendar className="h-5 w-5 text-white mr-2" />
            <span className="text-white font-semibold text-lg">Payment History</span>
          </div>
          <div className="p-6 overflow-x-auto">
            {paymentHistory.map((yearObj, idx) => (
              <div key={yearObj.year} className="mb-8">
                <h3 className="text-lg font-bold mb-2">Year {yearObj.year}</h3>
                {yearObj.semesters.map((sem, sidx) => (
                  <div key={sem.name} className="mb-4">
                    <h4 className="font-semibold mb-2">{sem.name}</h4>
                    <table className="w-full text-left mb-2">
                      <thead>
                        <tr className="border-b">
                          <th className="py-2 px-2 font-semibold">Month</th>
                          <th className="py-2 px-2 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sem.months.map((m, midx) => (
                          <tr key={m.month} className="border-b">
                            <td className="py-2 px-2 whitespace-nowrap">{m.month}</td>
                            <td className="py-2 px-2 whitespace-nowrap">
                              <Badge variant={m.status === "Paid" ? "success" : "destructive"}>{m.status}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

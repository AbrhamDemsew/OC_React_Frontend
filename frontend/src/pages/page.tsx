import { LoginForm } from "@/components/login-form"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-balance text-gray-900 dark:text-white mb-2">Oromia College</h1>
          <p className="text-muted-foreground text-pretty">Student Portal & Academic Management System</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}

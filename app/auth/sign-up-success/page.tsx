import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-md text-center">
        <div className="rounded-full bg-secondary/20 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-3xl">
          ✓
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-4">Welcome to Refabrix!</h1>
        <p className="text-muted-foreground mb-8">
          We've sent a confirmation email to your inbox. Please verify your email to complete your account setup.
        </p>
        <Link href="/">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Back to Home</Button>
        </Link>
      </div>
    </div>
  )
}

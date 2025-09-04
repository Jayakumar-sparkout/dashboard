import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function PasswordComponent() {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Validate Password</CardTitle>
        <CardDescription>Enter your password below to validate</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input id="confirm-password" type="password" required />
          </div>
          <Button type="submit" className="w-full">
            Validate Password
          </Button>
        </div>
        <div className="mt-4 space-y-2">
          <div>
            <CircleCheckIcon className="inline-block h-4 w-4 mr-1.5" />
            <span>Minimum length of 8 characters</span>
          </div>
          <div>
            <CircleCheckIcon className="inline-block h-4 w-4 mr-1.5" />
            <span>At least one uppercase letter</span>
          </div>
          <div>
            <CircleCheckIcon className="inline-block h-4 w-4 mr-1.5" />
            <span>At least one number</span>
          </div>
          <div>
            <CircleXIcon className="inline-block h-4 w-4 mr-1.5" />
            <span>At least one special character</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function CircleCheckIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}


function CircleXIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  )
}
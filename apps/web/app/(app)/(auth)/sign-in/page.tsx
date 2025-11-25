import { SignInForm } from "@/components/auth/signin-form"
import { GalleryVerticalEnd } from "lucide-react"
import Link from "next/link"


export default function SignInPage() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Link href="/" className="flex items-center gap-2 self-center font-medium">
        <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
          <GalleryVerticalEnd className="size-4" />
        </div>
        OrgFlow.
      </Link>
      <SignInForm />
    </div>
  )
}

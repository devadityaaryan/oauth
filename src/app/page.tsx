import { auth, signIn } from "@/lib/auth"
import { redirect } from "next/navigation"
 
export default async function SignIn() {
  const session = await auth()
  
  if (session?.user) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        action={async () => {
          "use server"
          await signIn("google")
        }}
      >
        <button 
          type="submit"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          Sign in with Google
        </button>
      </form>
    </div>
  )
} 
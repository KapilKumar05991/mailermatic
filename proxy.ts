import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export const proxy = auth((request) => {
  const auth = request.auth
})

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
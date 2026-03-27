import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export const proxy = auth((request) => {
  const authRoutes = ['/dashboard']
  const path = request.nextUrl.pathname
  const auth = request.auth
  const isAuthRoute = authRoutes.includes(path)

   console.log(auth)
  if(isAuthRoute && !auth){
    return NextResponse.redirect(new URL('/', request.url))
  } 
})

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
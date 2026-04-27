import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"


const PUBLIC_ROUTES = ['/']
const AUTH_ROUTES = ['/dashboard']

export const proxy = auth((request) => {
  const path = request.nextUrl.pathname
  const auth = request.auth
  console.log(auth)

  const isApiAuthRoute = path.startsWith('/api/auth')

  if(isApiAuthRoute) {
    return null
  }

  const isAuthRoute = AUTH_ROUTES.includes(path)
  const isPublicRoute = PUBLIC_ROUTES.includes(path)


  if(isAuthRoute && !auth){
    return NextResponse.redirect(new URL('/', request.url))
  }

  if(isPublicRoute && auth){
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
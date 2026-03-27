import NextAuth, { DefaultSession } from "next-auth"
import Google from "next-auth/providers/google"
import prisma from "./prisma"
import { PrismaAdapter } from "@auth/prisma-adapter"


export type ExtendUser = DefaultSession['user'] & {
    id: string
}

declare module "next-auth" {
    interface Session {
        user: ExtendUser
    }
}



export const scopes = [
    "https://www.googleapis.com/auth/gmail.readonly",
    "https://www.googleapis.com/auth/gmail.send",
    "https://www.googleapis.com/auth/gmail.modify",
].join(' ')

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: { strategy: "jwt" },
    providers: [
        Google({
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    scope: `openid email profile ${scopes}`
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            // console.log({
            //     jwtToken: token,
            //     jwtUser: user
            // })
            
            return token
        },
        async session({ session, token }) {
            // console.log({
            //     session,
            //     sessionToken: token
            // })
            session.user.id = token.sub!

            return session
        }
    },
    events: {
        async linkAccount({ user }) {
            await prisma.user.update({
                where: {
                    id: user.id
                },
                data: {
                    emailVerified: new Date()
                }
            })
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
})
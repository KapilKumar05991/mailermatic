import NextAuth, { DefaultSession } from "next-auth"
import Google from "next-auth/providers/google"
import prisma from "./prisma"
import { PrismaAdapter } from "@auth/prisma-adapter"


export type ExtendUser = DefaultSession['user'] & {
    id: string
    access_token: string
    refresh_token: string
    expires_at: number
}

declare module "next-auth" {
    interface Session {
        user: ExtendUser
    }
}

import { JWT } from "next-auth/jwt"
import axios from "axios"

declare module "next-auth/jwt" {
    interface JWT {
        access_token: string
        refresh_token: string
        expires_at: number
        error?: "RefreshTokenError"
    }
}


async function refreshAccessToken(token: JWT) {
    try {
        const res = await axios.post('https://oauth2.googleapis.com/token', {
            client_id: process.env.AUTH_GOOGLE_ID,
            client_secret: process.env.AUTH_GOOGLE_SECRET,
            refresh_token: token.refresh_token,
            grant_type: "refresh_token"
        })
        return res.data
    } catch (error) {
        throw error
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

            const account = await prisma.account.findFirst({
                where: {
                    userId: token.sub!
                }
            })

            token.access_token = account?.access_token!
            token.refresh_token = account?.refresh_token!
            token.expires_at = account?.expires_at!

            if (account?.expires_at! < Date.now()) {
                try {
                    // const newToken = await refreshAccessToken(token)
                    // token.access_token = newToken.access_token
                    // token.refresh_token = newToken.refresh_token
                    // token.expires_at = newToken.expires_at
                } catch (error) {
                    token.error = "RefreshTokenError"
                    console.log(error)
                    throw error
                }

            }
            return token
        },
        async session({ session, token }) {
            // console.log({
            //     session,
            //     sessionToken: token
            // })
            session.user.id = token.sub!
            session.user.access_token = token.access_token
            session.user.refresh_token = token.refresh_token
            session.user.expires_at = token.expires_at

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
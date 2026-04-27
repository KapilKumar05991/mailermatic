"use server"

import { auth, gmail } from '@googleapis/gmail'
import { auth as authSession } from '@/lib/auth'

import prisma from '../prisma'

export async function gmailClient() {

    const session = await authSession()
    if (!session || !session.user.id) {
        throw new GmailAuthError(
            "User not authenticated"
        )
    }
    const account = await prisma.account.findFirst({
        where: {
            userId: session.user.id,
            provider: 'google'
        }
    })

    if (!account) {
        throw new GmailAuthError(
            "No Google account linked. User must sign in with Google."
        )
    }

    const oauth2Client = new auth.OAuth2({
        client_id: process.env.AUTH_GOOGLE_ID,
        client_secret: process.env.AUTH_GOOGLE_SECRET,
    })

    oauth2Client.setCredentials({
        access_token: account.access_token,
        refresh_token: account.refresh_token,
        expiry_date: account.expires_at,
    })

    const gmailCient = gmail({
        version: 'v1',
        auth: oauth2Client
    })
    return gmailCient
}

function encodeToBase64(message: string) {
    return Buffer.from(message)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

export async function sendMail(message: string) {
    const client = await gmailClient()
    try {
        const result = await client.users.messages.send({
            userId: "me",
            requestBody: {
                raw: encodeToBase64(message)
            }
        })
        return result
    } catch (error) {
        throw error
    }
}

class GmailAuthError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "GmailAuthError"
    }
}





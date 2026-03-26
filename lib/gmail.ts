import { auth, gmail} from '@googleapis/gmail'

import {auth as auth2} from '@/lib/auth'

export async function getGmailCient() {
    
    const googleauth = new auth.OAuth2({
        client_id: process.env.AUTH_GOOGLE_ID,
        client_secret: process.env.AUTH_GOOGLE_SECRET,
    })
    
    const session = await auth2()
    googleauth.setCredentials({
        access_token: session?.user.access_token,
        refresh_token: session?.user.refresh_token,
        expiry_date: session?.user.expires_at,
    })

    const gmailCient = gmail({
        version: 'v1',
        auth: googleauth
    })

    return gmailCient
}

export async function getProfile() {
    const gmailCient = await getGmailCient()
    const profile = await gmailCient.users.getProfile({
        userId: 'me'
    })
    return profile.data
}

export async function getUserLabels() {
    const gmailCient = await getGmailCient()
    const labels = await gmailCient.users.labels.list({
        userId: 'me'
    })
    return labels.data
}

export async function getUserEmails() {
    const gmailCient = await getGmailCient()
    const emails = await gmailCient.users.messages.list({
        userId: 'me'
    })
    return emails.data
}
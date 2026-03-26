'use server'
import axios from 'axios'

export async function getProfile(accessToken: string) {
    try {
        
        const res = await axios.get(`https://gmail.googleapis.com/gmail/v1/users/me/profile`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })
        console.log(res.data)
        return res.data

    } catch (error) {
        console.log(error)
        return null
    }
}
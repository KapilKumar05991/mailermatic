"use server"

import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import z from "zod"
import { createCampaignSchema } from "@/schemas/zod"
import { Campaign } from "@/lib/generated/prisma/client"
import { sendMail } from "@/lib/gmail/gmail"

export async function getCampaignById(id: string) {
    try {
        const campaign = await prisma.campaign.findUnique({
            where: {
                id
            }
        })
        return campaign
    } catch (error) {
        console.log(error)
        return null
    }
}

export async function sendCampaign(campaign: Campaign, recipients: any[], emailKey: string) {

    const emails = recipients.map((recipient) => (recipient[emailKey!]))
    const updatedRecipients = await prisma.recipient.createManyAndReturn({
        data: emails.map((email) => ({ email })),
        skipDuplicates: true,
    });

    await prisma.campaignRecipient.createMany({
        data: updatedRecipients.map((recipient) => ({
            campaignId: campaign.id,
            recipientId: recipient.id,
        })),
        skipDuplicates: true,
    })
    emails.forEach(async (email) => {


        const messageParts = [
            `To: ${email}`,
            "Content-Type: text/html; charset=utf-8",
            "MIME-Version: 1.0",
            `Subject: ${campaign.subject}`,
            "",
            campaign.bodyHtml,
        ]
        const message = messageParts.join('\n')
        const result = await sendMail(message)
         console.log(result.data)
        //{
        //   id: '19dcfcab84119ff3',
        //   threadId: '19dcfcab84119ff3',
        //   labelIds: [ 'SENT' ]
        // }
    })


    const updatedCampaign = await prisma.campaign.update({
        where: {
            id: campaign.id
        },
        data: {
            ...campaign,
            status: "SENT",
        }
    })

    return {
        success: true,
        message: "Campaign Sent",
        campaign: updatedCampaign
    }
}

export async function getUserCampaigns() {
    const session = await auth()
    if (!session || !session.user.id) {
        throw new Error("Unauthorized")
    }
    try {
        const campaigns = await prisma.campaign.findMany({
            where: {
                userId: session.user.id
            },
            orderBy: {
                createdAt: "desc"
            }
        })
        return campaigns
    } catch (error) {
        console.log(error)
        return []
    }
}


export async function createCampaign(data: z.infer<typeof createCampaignSchema>) {

    try {
        const session = await auth()
        if (!session || !session.user.id) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const result = createCampaignSchema.safeParse(data)

        if (!result.success) {
            return {
                success: false,
                error: "Invalid Name"
            }
        }
        const { name } = result.data

        const isExist = await prisma.campaign.findUnique({
            where: {
                name,
                userId: session.user.id
            }
        })

        if (isExist) {
            return {
                success: false,
                error: "Name Already Taken"
            }
        }

        const campaign = await prisma.campaign.create({
            data: {
                name,
                userId: session.user.id,
                subject: "",
                bodyHtml: "",
            }
        })

        return {
            success: true,
            message: "Campaign Created",
            data: campaign
        }

    } catch (error) {
        console.log(error)
        return {
            success: false,
            error: "Internal Server Error"
        }
    }
}

export async function deleteCampaign(id: string) {
    try {
        const session = await auth()
        if (!session || !session.user.id) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        await prisma.campaign.delete({
            where: {
                id,
                userId: session.user.id
            }
        })
        return {
            success: true,
            message: "Campaign Deleted"
        }
    } catch (error) {
        console.log(error)
        return {
            success: false,
            error: "Internal Server Error"
        }
    }
}
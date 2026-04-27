
import { Campaign, Recipient } from '@/lib/generated/prisma/client'
import { create } from 'zustand'
import { useTableStore } from './table-store'
import { toast } from 'sonner'
import { sendCampaign } from '@/app/actions/campaign/action'

interface CampaignState {
    campaign: Campaign
    recipients: any[]
    setCampaign: (campaign: Campaign) => void
    setRecipients: (recipients: any[]) => void
    setBody: (body: string) => void
    setSubject: (subject: string) => void
    setAttachment: (attach: string) => void
    sendCampaign: () => Promise<void>
    reset: () => void
}

export const useCampaignStore = create<CampaignState>()((set, get) => ({
    campaign: {
        id: "",
        name: "",
        userId: "",
        subject: "",
        bodyHtml: "",
        attachments: [],
        status: "DRAFT",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    recipients: [],
    setCampaign: (campaign: Campaign) => {
        set({ campaign })
        console.log(get().campaign)
    },
    setRecipients(recipients) {
        set({ recipients })
        console.log(get().recipients)
    },
    setBody(body) {
        set({ campaign: { ...get().campaign, bodyHtml: body } })
        console.log(get().campaign.bodyHtml)
    },
    setSubject(subject) {
        set({ campaign: { ...get().campaign, subject } })
        console.log(get().campaign.subject)
    },
    setAttachment(attach) {
        // TODO: ADD ATTACHMENT 
    },
    async sendCampaign() {
        const campaign = get().campaign
        const recipients = get().recipients

        if (recipients.length === 0) {
            toast.error("Please Select Recipients")
            return
        }
        if (campaign.subject.length === 0) {
            toast.error("Please Enter Subject")
            return
        }
        if (campaign.bodyHtml.length === 0) {
            toast.error("Please Enter Message")
            return
        }
        const emailKey = useTableStore.getState().fields.find((field) => field.toLowerCase().includes("email"))

        const result = await sendCampaign(campaign,recipients,emailKey!)

        if(result.success) {
            set({ campaign: result.campaign })
            toast.success(result.message)
        } else {
            toast.error(result.message)
        }
    },
    reset: () => set(useCampaignStore.getInitialState()),
}))
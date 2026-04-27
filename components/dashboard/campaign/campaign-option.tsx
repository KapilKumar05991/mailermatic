"use client"

import { Button } from "@/components/ui/button"
import { DeleteAlert } from "./delete-alert"
import { useCampaignStore } from "@/store/campaign-store"

export default function CampaignOption() {

    const { sendCampaign } = useCampaignStore()

    return (
        <div className="px-4 flex gap-2">
            <DeleteAlert />
            <Button onClick={sendCampaign} size="lg">Send</Button>
        </div>
    )
}
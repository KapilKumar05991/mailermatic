"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Campaign } from "@/lib/generated/prisma/client"
import { useRouter } from "next/navigation"

interface Props {
    campaign: Campaign
}

export default function CampCard({ campaign }: Props) {
    const router = useRouter()
    return (
        <Card onClick={() => { router.replace(`/dashboard/campaigns/${campaign.id}`) }} className="cursor-pointer hover:shadow-lg transition-all duration-300">
            <CardHeader>
                <CardTitle>{campaign.name}</CardTitle>
                <CardDescription>{campaign.status}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>{campaign.createdAt.toDateString()}</p>
            </CardContent>
        </Card>
    )
}
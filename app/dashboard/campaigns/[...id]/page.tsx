import { getCampaignById } from "@/app/actions/campaign/action"
import CampaignOption from "@/components/dashboard/campaign/campaign-option"
import Recepients from "@/components/dashboard/campaign/recepients"
import TemplateEditor from "@/components/dashboard/campaign/template-editor"
import Topbar from "@/components/dashboard/topbar"
import { IconInfoTriangle } from "@tabler/icons-react"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const campaign = await getCampaignById(id[0])

    

    if (!campaign) {
        return (
            <div className="h-screen flex items-center justify-center">
                <span className="flex gap-2 items-center text-destructive text-2xl">
                    <IconInfoTriangle /> Campaign Not Found
                </span>
            </div>
        )
    }
    return (
        <section>
            <div className="flex items-center justify-between">
                <Topbar title={campaign.name} description={campaign.status} />
                <CampaignOption/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="overflow-scroll">
                    <TemplateEditor/>
                </div>
                <div>
                    <Recepients campaign={campaign}/>
                </div>
            </div>
        </section>
    )
}
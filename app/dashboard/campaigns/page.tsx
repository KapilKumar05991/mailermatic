import { getUserCampaigns } from "@/app/actions/campaign/action";
import CampCard from "@/components/dashboard/campaign/camp-card";
import { CreateCampaignDialog } from "@/components/dashboard/campaign/create-dialog";
import Topbar from "@/components/dashboard/topbar";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default async function Page() {
  const campaigns = await getUserCampaigns()
  return (
    <section>
      <div className="flex items-center justify-between">
        <Topbar title="Campaigns" description="Manage your email campaigns" />
        <div className="px-4">
          <CreateCampaignDialog />
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {campaigns.length === 0 ? (
          <Card className="cursor-pointer hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl">No Campaigns Yet</CardTitle>
              <CardDescription>Click on "New Campaign" to create</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          campaigns.map((campaign) => (
            <CampCard key={campaign.id} campaign={campaign} />
          ))
        )}
      </div>

    </section>
  )
}


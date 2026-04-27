import Topbar from "@/components/dashboard/topbar";
// import { getProfile } from "@/app/actions/gmail/action";




export default async function Page() {
  
  // const profile = await getProfile()
  // console.log(profile)
  return (
   <section className="w-full">
    <Topbar title="Dashboard" description="Welcome to your dashboard"/>
    {/* {JSON.stringify(profile)} */}
   </section>
  )
}

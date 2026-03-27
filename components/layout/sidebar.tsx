import { IconBrandGmail ,IconUser } from "@tabler/icons-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroupLabel, SidebarHeader } from "../ui/sidebar";
import { SidebarUser } from "./sidebar-user";
import { SidebarNav } from "./sidebar-nav";


export default function AppSidebar() {
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <div className="">
                    <IconBrandGmail className="mx-auto size-5" />
                </div>
            </SidebarHeader>
            <SidebarContent>
                
                <SidebarNav/>
            </SidebarContent>
            <SidebarFooter>
                <SidebarUser />
            </SidebarFooter>
        </Sidebar>
    )
}
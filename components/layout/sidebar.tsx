'use client'
import { IconBrandGmail } from "@tabler/icons-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroupLabel, SidebarHeader, SidebarTrigger, useSidebar } from "../ui/sidebar";
import { SidebarUser } from "./sidebar-user";
import { SidebarNav } from "./sidebar-nav";


export default function AppSidebar() {
    const { state } = useSidebar()
    console.log(state)
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <div className="flex justify-between items-center gap-2">
                    {state.includes('expanded') ?

                        <span className="text-xl font-semibold">
                            mailermatic
                        </span>
                        : ''
                    }
                    <SidebarTrigger />
                </div>
            </SidebarHeader>
            <SidebarContent>

                <SidebarNav />
            </SidebarContent>
            <SidebarFooter>
                <SidebarUser />
            </SidebarFooter>
        </Sidebar>
    )
}
"use client"

import { ChevronRight, type LucideIcon } from "lucide-react"

import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { IconChartArcs, IconDashboard, IconMailAi, IconSettings } from "@tabler/icons-react"
import Link from "next/link"
import { Button } from "../ui/button"

const navItems = [
    {
        title: "Dashboard",
        url: "/",
        icon: IconDashboard,
    },
    {
        title: "Campaigns",
        url: "/campaigns",
        icon: IconMailAi,
    },
    {
        title: "Automations",
        url: "/automations",
        icon: IconSettings,
    },
    {
        title: "Analytics",
        url: "/analytics",
        icon: IconChartArcs,
    },
]

export function SidebarNav() {
    return (
        <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {navItems.map((item, index) => (

                    <SidebarMenuItem key={index}>
                        <SidebarMenuButton tooltip={item.title}>
                            {item.icon && <item.icon />}
                            <Link href={`/dashboard${item.url}`} >{item.title}</Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
}

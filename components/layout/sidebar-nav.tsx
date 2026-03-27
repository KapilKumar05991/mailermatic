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
import { IconDashboard, IconSettings } from "@tabler/icons-react"
import Link from "next/link"

const navItems = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: IconDashboard,
    },
    {
        title: "Settings",
        url: "/settings",
        icon: IconSettings,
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
                            <Link href='/dashboard' >{item.title}</Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
}

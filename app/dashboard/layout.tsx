import AppSidebar from "@/components/layout/sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";


export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <TooltipProvider>

            <SidebarProvider>
                <AppSidebar />
                <main>
                    <SidebarTrigger />
                    <SidebarInset>{children}</SidebarInset>
                </main>
            </SidebarProvider>
        </TooltipProvider>
    )
}
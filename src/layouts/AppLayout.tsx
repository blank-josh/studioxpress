import { Outlet } from "react-router-dom";
import {
  SidebarInset,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarRail />
      <SidebarInset>
        <header className="sticky top-0 z-10 border-b border-sidebar-border bg-background/60 backdrop-blur-sm">
          <div className="flex h-14 items-center gap-2 px-4">
            <SidebarTrigger />
            <div className="ml-2 text-sm text-muted-foreground">Cmd/Ctrl+B to toggle</div>
          </div>
        </header>
        <div className="min-h-[calc(100svh-3.5rem)]">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

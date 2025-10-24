import { useLocation, NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { LayoutDashboard, BookOpenText, Mic, CalendarDays, Sparkles, Users, Settings } from "lucide-react";

const navItems = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/planning", label: "Planning", icon: Sparkles },
  { to: "/app/script", label: "Script Studio", icon: BookOpenText },
  { to: "/app/record", label: "Recording", icon: Mic },
  { to: "/app/schedule", label: "Schedule", icon: CalendarDays },
  { to: "/app/guests", label: "Guests", icon: Users },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export default function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-2">
        <div className="flex items-center gap-2 px-2 py-1 rounded-md">
          <Mic className="w-4 h-4 text-sidebar-accent-foreground" />
          <span className="font-semibold">Podcast Planner</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map(({ to, label, icon: Icon }) => {
                const isActive = location.pathname.startsWith(to);
                return (
                  <SidebarMenuItem key={to}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <NavLink to={to} className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

import { useAuth, UserRole } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard, FileText, Plus, Upload, CreditCard, Eye,
  Users, Settings, ClipboardList, Shield, BarChart3, FileSearch,
  AlertTriangle, CheckCircle, BookOpen, FilePen, Download,
  LogOut, Leaf, History,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navByRole: Record<UserRole, { label: string; items: NavItem[] }[]> = {
  admin: [
    {
      label: "Overview",
      items: [
        { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
        { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
      ],
    },
    {
      label: "Management",
      items: [
        { title: "User Management", url: "/admin/users", icon: Users },
        { title: "Role Assignment", url: "/admin/roles", icon: Shield },
        { title: "Sectors", url: "/admin/sectors", icon: Settings },
        { title: "Categories", url: "/admin/categories", icon: ClipboardList },
        { title: "Templates", url: "/admin/templates", icon: FileText },
      ],
    },
    {
      label: "System",
      items: [
        { title: "Audit Logs", url: "/admin/audit", icon: History },
      ],
    },
  ],
  proponent: [
    {
      label: "Applications",
      items: [
        { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
        { title: "New Application", url: "/dashboard/new", icon: Plus },
        { title: "My Applications", url: "/dashboard/applications", icon: FileText },
      ],
    },
    {
      label: "Account",
      items: [
        { title: "Profile", url: "/dashboard/profile", icon: Users },
      ],
    },
  ],
  scrutiny: [
    {
      label: "Review",
      items: [
        { title: "Dashboard", url: "/scrutiny", icon: LayoutDashboard },
        { title: "Applications Queue", url: "/scrutiny/queue", icon: ClipboardList },
      ],
    },
  ],
  mom: [
    {
      label: "Meetings",
      items: [
        { title: "Dashboard", url: "/mom", icon: LayoutDashboard },
        { title: "Meeting Queue", url: "/mom/queue", icon: ClipboardList },
      ],
    },
  ],
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  if (!user) return null;

  const groups = navByRole[user.role] || [];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-foreground">EC Portal</span>
              <span className="text-[10px] text-sidebar-foreground/60">Environmental Clearance</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end
                        className="hover:bg-sidebar-accent"
                        activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                      >
                        <item.icon className="mr-2 h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed && (
          <div className="flex items-center gap-2 mb-3 px-2">
            <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-bold text-sidebar-foreground">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-sidebar-foreground">{user.name}</span>
              <span className="text-[10px] text-sidebar-foreground/60 capitalize">{user.role}</span>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "default"}
          className="w-full text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Logout</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

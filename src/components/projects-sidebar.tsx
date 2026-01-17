"use client";

import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import {
  ArrowLeft,
  Sparkles,
  Settings,
  ChevronsUpDown,
  LogOut,
  User,
  BookOpen,
  Wrench,
  Puzzle,
  Phone,
  ChevronRight,
  UserCircle,
  FileText,
  BarChart,
  Megaphone,
  PhoneOutgoing,
  Plug,
} from "lucide-react";
import { FaMailBulk, FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Mock project data - in a real app, this would come from an API
const mockProjects = [
  {
    id: "1",
    name: "E-commerce Assistant",
  },
  {
    id: "2",
    name: "Customer Support Bot",
  },
  {
    id: "3",
    name: "Sales Lead Generator",
  },
  {
    id: "4",
    name: "FAQ Chatbot",
  },
  {
    id: "5",
    name: "Product Recommender",
  },
];

function ProjectSwitcher() {
  const params = useParams();
  const pathname = usePathname();
  const currentProjectId = params?.id as string;
  const currentProject = mockProjects.find((p) => p.id === currentProjectId);
  const isProjectListPage = pathname === "/projects";

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
          <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
            <Sparkles className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">
              {isProjectListPage
                ? "All Projects"
                : currentProject?.name || "Select Project"}
            </span>
            <span className="truncate text-xs">
              {isProjectListPage ? "Project Management" : "Prompt Studio"}
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function ProjectNav() {
  const pathname = usePathname();
  const params = useParams();
  const projectId = params?.id as string;
  const isProjectListPage = pathname === "/projects";

  // Don't show project navigation on the projects list page
  if (isProjectListPage || !projectId) {
    return null;
  }

  const configureNavigation = [
    {
      name: "Agent",
      href: `/projects/${projectId}/agent`,
      icon: UserCircle,
    },
    {
      name: "Knowledge Base",
      href: `/projects/${projectId}/knowledge-base`,
      icon: BookOpen,
    },
    {
      name: "Tool Functions",
      href: `/projects/${projectId}/tool-functions`,
      icon: Wrench,
    },
    {
      name: "Integration",
      href: `/projects/${projectId}/integration`,
      icon: Plug,
    },
  ];

  const interfacesSubMenu = [
    {
      name: "Telegram",
      href: `/projects/${projectId}/interfaces/telegram`,
      icon: FaTelegram,
    },
    {
      name: "WhatsApp Business",
      href: `/projects/${projectId}/interfaces/whatsapp`,
      icon: FaWhatsapp,
    },
    {
      name: "Instagram DM",
      href: `/projects/${projectId}/interfaces/instagram`,
      icon: FaInstagram,
    },
    {
      name: "Gmail",
      href: `/projects/${projectId}/interfaces/gmail`,
      icon: FaMailBulk,
    },
    {
      name: "Telephony",
      href: `/projects/${projectId}/interfaces/telephony`,
      icon: Phone,
    },
  ];

  const activitiesNavigation = [
    {
      name: "Broadcast Message",
      href: `/projects/${projectId}/activities/broadcast-message`,
      icon: Megaphone,
    },
    {
      name: "Outbound Call",
      href: `/projects/${projectId}/activities/outbound-call`,
      icon: PhoneOutgoing,
    },
  ];

  const monitoringNavigation = [
    {
      name: "Transcripts",
      href: `/projects/${projectId}/monitoring/transcripts`,
      icon: FileText,
    },
    {
      name: "Analytics",
      href: `/projects/${projectId}/monitoring/analytics`,
      icon: BarChart,
    },
  ];

  const settingsNavigation = [
    {
      name: "Settings",
      href: `/projects/${projectId}/settings`,
      icon: Settings,
    },
  ];

  // Check if any interface submenu is active
  const isInterfacesActive = interfacesSubMenu.some(
    (item) => pathname === item.href
  );

  return (
    <>
      {/* CONFIGURE Group */}
      <SidebarGroup>
        <SidebarGroupLabel>CONFIGURE</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {configureNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                    <Link href={item.href}>
                      {item.icon && <item.icon />}
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* CHANNEL Group */}
      <SidebarGroup>
        <SidebarGroupLabel>CHANNEL</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <Collapsible asChild defaultOpen={isInterfacesActive}>
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip="Interfaces" isActive={isInterfacesActive}>
                    <Puzzle />
                    <span>Interfaces</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2">
                  <SidebarMenuSub>
                    {interfacesSubMenu.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <SidebarMenuSubItem key={item.name}>
                          <SidebarMenuSubButton asChild isActive={isActive}>
                            <Link href={item.href}>
                              {item.icon && <item.icon />}
                              <span>{item.name}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* ACTIVITIES Group */}
      <SidebarGroup>
        <SidebarGroupLabel>ACTIVITIES</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {activitiesNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                    <Link href={item.href}>
                      {item.icon && <item.icon />}
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* MONITORING Group */}
      <SidebarGroup>
        <SidebarGroupLabel>MONITORING</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {monitoringNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                    <Link href={item.href}>
                      {item.icon && <item.icon />}
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Settings Group */}
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {settingsNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                    <Link href={item.href}>
                      {item.icon && <item.icon />}
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );
}

function BackToProjects() {
  const pathname = usePathname();
  const isProjectListPage = pathname === "/projects";

  // Don't show "Back to Projects" on the projects list page
  if (isProjectListPage) {
    return null;
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Back to Projects">
              <Link href="/projects">
                <ArrowLeft />
                <span>Back to Projects</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function NavUser() {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
                  UN
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">User Name</span>
                <span className="truncate text-xs">user@example.com</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
                    UN
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">User Name</span>
                  <span className="truncate text-xs">user@example.com</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <User />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                Settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export function ProjectsSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <ProjectSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <BackToProjects />
        <ProjectNav />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

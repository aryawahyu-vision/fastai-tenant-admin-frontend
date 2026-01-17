"use client";

import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/sidebar";
import { ProjectsSidebar } from "@/components/projects-sidebar";

export function SidebarWrapper() {
  const pathname = usePathname();
  // Use ProjectsSidebar only for project detail pages (/projects/[id]/*)
  // Use AppSidebar for /projects list page and all other routes
  const isProjectDetailPage = pathname?.startsWith("/projects/") && pathname !== "/projects";

  if (isProjectDetailPage) {
    return <ProjectsSidebar />;
  }

  return <AppSidebar />;
}

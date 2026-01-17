export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This layout wraps all pages under /projects
  // The sidebar is handled by SidebarWrapper in the root layout
  return <>{children}</>;
}

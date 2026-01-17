import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const templates = [
  {
    id: "1",
    title: "Customer Support",
    description:
      "Resolve customer issues with technical expertise and empathy.",
    color: "#3b82f6", // blue
  },
  {
    id: "2",
    title: "Sales Assistant",
    description:
      "Help customers find products and guide purchases.",
    color: "#10b981", // green
  },
  {
    id: "3",
    title: "Lead Qualification",
    description:
      "Identify and qualify leads by understanding their needs.",
    color: "#a855f7", // purple
  },
  {
    id: "4",
    title: "FAQ Bot",
    description:
      "Answer FAQs instantly with accurate information.",
    color: "#f97316", // orange
  },
];

function getInitials(title: string): string {
  return title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Home() {
  return (
    <SidebarInset>
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="mx-auto max-w-7xl w-full">
          <div className="flex items-center gap-2 mb-2 md:hidden">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex flex-col gap-6">
            {/* Template Section */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold tracking-tight">
                  Templates
                </h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {templates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer transition-colors hover:bg-accent/50 shadow-none"
                  >
                    <CardContent className="flex flex-col items-center gap-2 text-center">
                      <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                        <AvatarFallback
                          className="text-white rounded-lg"
                          style={{ backgroundColor: template.color }}
                        >
                          {getInitials(template.title)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col gap-0.5">
                        <h3 className="text-sm font-medium">
                          {template.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {template.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

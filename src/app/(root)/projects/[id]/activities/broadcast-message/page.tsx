"use client";

import { useParams } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function BroadcastMessagePage() {
  const params = useParams();
  const projectId = params?.id as string;

  return (
    <SidebarInset>
      <div className="flex flex-1 flex-col h-screen">
        <div className="flex items-center gap-2 p-4 border-b md:hidden">
          <SidebarTrigger className="-ml-1" />
        </div>
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl w-full">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-semibold tracking-tight mb-2">
                Broadcast Message
              </h1>
              <p className="text-sm text-muted-foreground">
                Create and send broadcast messages to multiple recipients.
              </p>
            </div>

            {/* Content will go here */}
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

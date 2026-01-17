"use client";

import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function SubscriptionPage() {
  return (
    <SidebarInset>
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="mx-auto max-w-7xl w-full">
          <div className="flex items-center gap-2 mb-2 md:hidden">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                Subscription
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your subscription plan and features.
              </p>
            </div>

            {/* Content will go here */}
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

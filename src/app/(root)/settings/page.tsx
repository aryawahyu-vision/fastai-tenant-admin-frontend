"use client";

import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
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
                Settings
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your account settings and preferences.
              </p>
            </div>

            {/* Language Selection Section */}
            <Card className="shadow-none bg-sidebar">
              <CardHeader>
                <CardTitle>Language</CardTitle>
                <CardDescription>
                  Choose your preferred language for the interface.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground min-w-[100px]">
                    Language
                  </span>
                  <LanguageSwitcher variant="white" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

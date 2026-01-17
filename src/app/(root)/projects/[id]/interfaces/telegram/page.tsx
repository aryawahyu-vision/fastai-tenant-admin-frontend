"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Send, Save, Eye, EyeOff } from "lucide-react";

export default function TelegramPage() {
  const params = useParams();
  const projectId = params?.id as string;
  const [botToken, setBotToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleTestMessage = async () => {
    if (!botToken.trim()) {
      toast.error("Please enter a Telegram Bot Token first.");
      return;
    }

    setIsTesting(true);

    try {
      // Simulate API call to test Telegram connection
      // In a real app, this would call your backend API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock success response
      toast.success("Test message sent successfully! Check your Telegram bot.");
    } catch (error) {
      toast.error("Failed to send test message. Please check your bot token.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async () => {
    if (!botToken.trim()) {
      toast.error("Please enter a Telegram Bot Token.");
      return;
    }

    setIsSaving(true);

    try {
      // Simulate API call to save configuration
      // In a real app, this would call your backend API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Telegram configuration saved successfully!");
    } catch (error) {
      toast.error("Failed to save configuration. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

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
                Telegram
              </h1>
              <p className="text-sm text-muted-foreground">
                Configure Telegram integration for your agent.
              </p>
            </div>

            {/* Configuration Form */}
            <div className="max-w-lg">
              <Card className="shadow-none border-1">
                <CardContent className="space-y-6">
                  {/* Bot Token Field */}
                  <div className="space-y-2">
                    <Label htmlFor="bot-token">Telegram Bot Token</Label>
                    <div className="relative">
                      <Input
                        id="bot-token"
                        type={showToken ? "text" : "password"}
                        value={botToken}
                        onChange={(e) => setBotToken(e.target.value)}
                        placeholder="Enter your Telegram Bot Token"
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowToken(!showToken)}
                        aria-label={showToken ? "Hide token" : "Show token"}
                      >
                        {showToken ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Your bot token is encrypted and stored securely.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    {/* <Button
                      onClick={handleTestMessage}
                      disabled={isTesting || isSaving}
                      variant="outline"
                    >
                      {isTesting ? "Sending..." : "Send Test Message"}
                    </Button> */}
                    <Button
                      onClick={handleSave}
                      disabled={isTesting || isSaving}
                    >
                      {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

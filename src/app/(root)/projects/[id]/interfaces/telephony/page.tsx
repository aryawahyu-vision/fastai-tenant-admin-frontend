"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Phone, Cloud, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function TelephonyPage() {
  const params = useParams();
  const projectId = params?.id as string;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<"vonage" | "twilio">("vonage");
  
  // Vonage form state
  const [vonagePhoneNumber, setVonagePhoneNumber] = useState("");
  const [vonageApiKey, setVonageApiKey] = useState("");
  const [vonageApiSecret, setVonageApiSecret] = useState("");
  const [vonageName, setVonageName] = useState("");

  // Twilio form state
  const [twilioPhoneNumber, setTwilioPhoneNumber] = useState("");
  const [twilioAccountSid, setTwilioAccountSid] = useState("");
  const [twilioAuthToken, setTwilioAuthToken] = useState("");
  const [twilioName, setTwilioName] = useState("");

  const handleAddPhoneNumber = () => {
    setIsDialogOpen(true);
    // Reset form when opening dialog
    setSelectedProvider("vonage");
    setVonagePhoneNumber("");
    setVonageApiKey("");
    setVonageApiSecret("");
    setVonageName("");
    setTwilioPhoneNumber("");
    setTwilioAccountSid("");
    setTwilioAuthToken("");
    setTwilioName("");
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    // Reset form when canceling
    setVonagePhoneNumber("");
    setVonageApiKey("");
    setVonageApiSecret("");
    setVonageName("");
    setTwilioPhoneNumber("");
    setTwilioAccountSid("");
    setTwilioAuthToken("");
    setTwilioName("");
  };

  const handleCreate = () => {
    // Handle create action
    // In a real app, this would call your backend API
    if (selectedProvider === "vonage") {
      console.log("Create Vonage phone number:", {
        provider: selectedProvider,
        name: vonageName,
        phoneNumber: vonagePhoneNumber,
        apiKey: vonageApiKey,
        apiSecret: vonageApiSecret,
      });
    } else if (selectedProvider === "twilio") {
      console.log("Create Twilio phone number:", {
        provider: selectedProvider,
        name: twilioName,
        phoneNumber: twilioPhoneNumber,
        accountSid: twilioAccountSid,
        authToken: twilioAuthToken,
      });
    }
    
    // Close dialog after creation
    setIsDialogOpen(false);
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
                Telephony
              </h1>
              <p className="text-sm text-muted-foreground">
                Configure telephony integration for your agent.
              </p>
            </div>

            <Card className="shadow-none bg-sidebar">
              <CardContent>
                {/* Empty State */}
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Phone />
                    </EmptyMedia>
                    <EmptyTitle className="font-semibold">No phone numbers exist</EmptyTitle>
                    <EmptyDescription>
                      Get started by adding your first phone number to enable telephony integration.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button onClick={handleAddPhoneNumber}>
                      <Plus className="size-4 mr-2" />
                      Add Phone Number
                    </Button>
                  </EmptyContent>
                </Empty>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Phone Number Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="lg:min-w-3xl">
          <DialogHeader>
            <DialogTitle>Add Phone Number</DialogTitle>
            <DialogDescription>
              Add a phone number to your project to enable telephony integration.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-12 gap-6 mt-2">
            <div className="col-span-4">
              <div className="flex flex-col gap-2">
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full border flex items-center justify-start gap-2 h-[42px]",
                    selectedProvider === "vonage" && "bg-accent"
                  )}
                  onClick={() => setSelectedProvider("vonage")}
                >
                  Vonage
                </Button>

                <Button
                  variant="ghost"
                  className={cn(
                    "w-full border flex items-center justify-start gap-2 h-[42px]",
                    selectedProvider === "twilio" && "bg-accent"
                  )}
                  onClick={() => setSelectedProvider("twilio")}
                >
                  Twilio
                </Button>
              </div>
            </div>

            <div className="col-span-8 border-l pl-6">
              {selectedProvider === "vonage" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="vonage-name">Name</Label>
                    <Input
                      id="vonage-name"
                      value={vonageName}
                      onChange={(e) => setVonageName(e.target.value)}
                      placeholder="Enter a name for this phone number (optional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vonage-phone">Vonage Phone Number</Label>
                    <Input
                      id="vonage-phone"
                      value={vonagePhoneNumber}
                      onChange={(e) => setVonagePhoneNumber(e.target.value)}
                      placeholder="Enter Vonage phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vonage-api-key">Vonage API Key</Label>
                    <Input
                      id="vonage-api-key"
                      value={vonageApiKey}
                      onChange={(e) => setVonageApiKey(e.target.value)}
                      placeholder="Enter Vonage API Key"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vonage-api-secret">Vonage API Secret</Label>
                    <Input
                      id="vonage-api-secret"
                      type="password"
                      value={vonageApiSecret}
                      onChange={(e) => setVonageApiSecret(e.target.value)}
                      placeholder="Enter Vonage API Secret"
                    />
                  </div>
                </div>
              )}
              {selectedProvider === "twilio" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="twilio-name">Name</Label>
                    <Input
                      id="twilio-name"
                      value={twilioName}
                      onChange={(e) => setTwilioName(e.target.value)}
                      placeholder="Enter a name for this phone number (optional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twilio-phone">Twilio Phone Number</Label>
                    <Input
                      id="twilio-phone"
                      value={twilioPhoneNumber}
                      onChange={(e) => setTwilioPhoneNumber(e.target.value)}
                      placeholder="Enter Twilio phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twilio-account-sid">Twilio Account SID</Label>
                    <Input
                      id="twilio-account-sid"
                      value={twilioAccountSid}
                      onChange={(e) => setTwilioAccountSid(e.target.value)}
                      placeholder="Enter Twilio Account SID"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twilio-auth-token">Twilio Auth Token</Label>
                    <Input
                      id="twilio-auth-token"
                      type="password"
                      value={twilioAuthToken}
                      onChange={(e) => setTwilioAuthToken(e.target.value)}
                      placeholder="Enter Twilio Auth Token"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarInset>
  );
}

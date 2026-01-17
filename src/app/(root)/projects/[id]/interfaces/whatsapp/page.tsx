"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MessageSquare, CheckCircle2, ArrowRight, Info, Copy, Facebook, AlertCircle, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhoneNumber {
  id: string;
  number: string;
  provider: string;
}

interface WhatsAppNumber {
  id: string;
  number: string;
  businessDisplayName: string;
  status: "active" | "inactive";
}

interface WhatsAppConnector {
  whatsappBusinessAccountId: string;
  metaBusinessManagerId: string;
  numbers: WhatsAppNumber[];
}

// Mock phone numbers - in a real app, this would come from an API
const mockPhoneNumbers: PhoneNumber[] = [
  {
    id: "1",
    number: "+1234567890",
    provider: "WhatsApp",
  }
];

// Mock WhatsApp connector - set to null to show empty state, or provide data to show connector info
// const mockWhatsAppConnector: WhatsAppConnector | null = {
//   whatsappBusinessAccountId: "123456789012345",
//   metaBusinessManagerId: "987654321098765",
//   numbers: [
//     {
//       id: "1",
//       number: "+1234567890",
//       businessDisplayName: "My Business",
//       status: "active",
//     },
//     {
//       id: "2",
//       number: "+0987654321",
//       businessDisplayName: "Support Team",
//       status: "inactive",
//     },
//   ],
// };

const mockWhatsAppConnector: WhatsAppConnector | null = null;

export default function WhatsAppPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // Step 1: About & Requirements, Step 2: Select Phone, Step 3: Link Account, Step 4: Success
  const [selectedPhoneNumber, setSelectedPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  
  // Get selected phone number details
  const selectedPhone = mockPhoneNumbers.find(p => p.id === selectedPhoneNumber);

  const handleGetStarted = () => {
    setIsWizardOpen(true);
    setCurrentStep(1);
    setSelectedPhoneNumber("");
    setOtp(["", "", "", "", "", ""]);
  };

  const handleNext = () => {
    if (currentStep === 1) {
      // Move from About/Requirements to Select Phone Number
      setCurrentStep(2);
    } else if (currentStep === 2 && selectedPhoneNumber) {
      // Move from Select Phone Number to Link Account
      setCurrentStep(3);
    } else if (currentStep === 3) {
      // Move from Link Account to Success
      setCurrentStep(4);
    }
  };

  const handleCancel = () => {
    setIsWizardOpen(false);
    setCurrentStep(1);
    setSelectedPhoneNumber("");
    setOtp(["", "", "", "", "", ""]);
  };

  const handleGoToPhoneNumbers = () => {
    setIsWizardOpen(false);
    router.push("/phone-numbers");
  };

  const handleCopyPhoneNumber = () => {
    if (selectedPhone) {
      navigator.clipboard.writeText(selectedPhone.number);
      // TODO: Show toast notification
    }
  };

  const handleContinueWithFacebook = () => {
    // TODO: Open Facebook popup window
    console.log("Continue with Facebook clicked");
    // Mock OTP generation - in real app, this would come from API
    setOtp(["1", "2", "3", "4", "5", "6"]);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    if (!/^\d*$/.test(value)) return; // Only allow numbers
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pastedData[i] || "";
      }
      setOtp(newOtp);
    }
  };

  const handleCopyOtp = () => {
    const otpString = otp.join("");
    if (otpString.length === 6) {
      navigator.clipboard.writeText(otpString);
      // TODO: Show toast notification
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
            <div className="mb-8">
              <h1 className="text-2xl font-semibold tracking-tight mb-2">
                WhatsApp
              </h1>
              <p className="text-sm text-muted-foreground">
                Configure WhatsApp integration for your agent.
              </p>
            </div>

            {/* WhatsApp Connector Info or Empty Placeholder */}
            {mockWhatsAppConnector ? (
              <div className="space-y-6">
                {/* Connector Info Card */}
                <Card>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">WhatsApp Business Account ID</Label>
                      <p className="text-sm font-mono mt-1">{mockWhatsAppConnector.whatsappBusinessAccountId}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Meta Business Manager ID</Label>
                      <p className="text-sm font-mono mt-1">{mockWhatsAppConnector.metaBusinessManagerId}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* WhatsApp Numbers Table */}
                <Card>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>WhatsApp Number</TableHead>
                          <TableHead>Business Display Name</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockWhatsAppConnector.numbers.map((number) => (
                          <TableRow key={number.id}>
                            <TableCell className="font-medium font-mono">
                              {number.number}
                            </TableCell>
                            <TableCell>{number.businessDisplayName}</TableCell>
                            <TableCell>
                              {number.status === "active" ? (
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="size-4 text-green-600 dark:text-green-400" />
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <X className="size-4 text-red-600 dark:text-red-400" />
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="shadow-none bg-sidebar">
                <CardContent>
                  <Empty>
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <MessageSquare />
                      </EmptyMedia>
                      <EmptyTitle className="font-semibold">No WhatsApp connection</EmptyTitle>
                      <EmptyDescription>
                        Get started by connecting your WhatsApp Business Account to enable WhatsApp messaging.
                      </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <Button onClick={handleGetStarted} size="lg">
                        Get Started
                        <ArrowRight className="size-4 ml-2" />
                      </Button>
                    </EmptyContent>
                  </Empty>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Wizard Dialog */}
      <Dialog open={isWizardOpen} onOpenChange={setIsWizardOpen}>
        <DialogContent className="lg:min-w-2xl max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>WhatsApp Setup Wizard</DialogTitle>
            <DialogDescription>
              Follow these steps to configure your WhatsApp integration.
            </DialogDescription>
          </DialogHeader>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-6">
            <div className={cn(
              "flex items-center justify-center size-8 rounded-full text-sm font-medium",
              currentStep >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              1
            </div>
            <div className={cn(
              "h-1 flex-1",
              currentStep >= 2 ? "bg-primary" : "bg-muted"
            )} />
            <div className={cn(
              "flex items-center justify-center size-8 rounded-full text-sm font-medium",
              currentStep >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              2
            </div>
            <div className={cn(
              "h-1 flex-1",
              currentStep >= 3 ? "bg-primary" : "bg-muted"
            )} />
            <div className={cn(
              "flex items-center justify-center size-8 rounded-full text-sm font-medium",
              currentStep >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              3
            </div>
            <div className={cn(
              "h-1 flex-1",
              currentStep >= 4 ? "bg-primary" : "bg-muted"
            )} />
            <div className={cn(
              "flex items-center justify-center size-8 rounded-full text-sm font-medium",
              currentStep >= 4 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              4
            </div>
          </div>

          {/* Step 1: About & Requirements */}
          {currentStep === 1 && (
            <div className="space-y-6">
              {/* About Section */}
              <div>
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-sm text-muted-foreground">
                  Connect your AI agent to WhatsApp Business API to enable seamless communication with your customers through WhatsApp messaging.
                </p>
              </div>

              {/* Requirements Section */}
              <div>
                <h3 className="text-lg font-semibold mb-2">What You Need</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Before you begin, make sure you have the following requirements ready.
                </p>
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div className="flex items-start gap-3" key={index}>
                      <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-medium text-sm mb-1">Lorem ipsum</h4>
                        <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Select Phone Number */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Select Phone Number</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose a phone number to register for WhatsApp Business API integration.
                </p>
              </div>

              {/* Info Alert */}
              <div className="flex gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
                <Info className="size-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    Don't have a phone number yet?
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    You can create a phone number via the{" "}
                    <button
                      onClick={handleGoToPhoneNumbers}
                      className="underline font-medium hover:text-blue-900 dark:hover:text-blue-100"
                    >
                      Phone Numbers
                    </button>
                    {" "}or{" "}
                    <button className="underline font-medium hover:text-blue-900 dark:hover:text-blue-100">
                      raise a ticket
                    </button>
                    {" "}for assistance.
                  </p>
                </div>
              </div>

              {/* Phone Number Selection */}
              <div className="space-y-2">
                <Label htmlFor="phone-number">Phone Number</Label>
                <NativeSelect
                  id="phone-number"
                  value={selectedPhoneNumber}
                  onChange={(e) => setSelectedPhoneNumber(e.target.value)}
                  className="w-full"
                >
                  <NativeSelectOption value="">Select a phone number</NativeSelectOption>
                  {mockPhoneNumbers.length > 0 ? (
                    mockPhoneNumbers.map((phone) => (
                      <NativeSelectOption key={phone.id} value={phone.id}>
                        {phone.number} ({phone.provider})
                      </NativeSelectOption>
                    ))
                  ) : (
                    <NativeSelectOption value="" disabled>
                      No phone numbers available
                    </NativeSelectOption>
                  )}
                </NativeSelect>
                {mockPhoneNumbers.length === 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    No phone numbers found. Please create one first.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Link WhatsApp Business Account */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Link WhatsApp Business Account</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect your WhatsApp Business Account to the selected phone number.
                </p>
              </div>

              {/* Alert: Keep Window Open */}
              <div className="flex gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-lg">
                <AlertCircle className="size-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                    Keep this window open
                  </p>
                  <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                    Please keep this window open while completing the Facebook authentication process. You'll be redirected back here after authentication.
                  </p>
                </div>
              </div>

              {/* Link to WhatsApp Account */}
              <div className="space-y-3">
                <Label>Link to WhatsApp Account</Label>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    You will be redirected to a Meta popup window to authenticate and link your WhatsApp Business Account.
                  </p>
                  <Button
                    onClick={handleContinueWithFacebook}
                    className="w-full sm:w-auto"
                    variant="outline"
                  >
                    <Facebook className="size-4 mr-2" />
                    Continue with Facebook
                  </Button>
                </div>
              </div>

              {/* Copy Phone Number */}
              <div className="space-y-3">
                <Label>Copy Phone Number</Label>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    You will need this phone number when the Facebook popup dialog opens. Copy it now for easy access.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      value={selectedPhone?.number || ""}
                      readOnly
                      className="font-mono"
                    />
                    <Button
                      onClick={handleCopyPhoneNumber}
                      variant="outline"
                      size="icon"
                      disabled={!selectedPhone}
                    >
                      <Copy className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Verify Selected Number */}
              <div className="space-y-3">
                <Label>Verify Selected Number</Label>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Copy the verification code below and input it into the Facebook popup dialog to complete the linking process.
                  </p>
                  
                  {/* OTP Input */}
                  <div className="space-y-2">
                    <div className="flex gap-2 justify-start">
                      {otp.map((digit, index) => (
                        <Input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(index, e)}
                          onPaste={handleOtpPaste}
                          className={cn(
                            "w-12 h-12 text-center text-lg font-semibold font-mono",
                            digit && "border-primary"
                          )}
                          placeholder="0"
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        onClick={handleCopyOtp}
                        variant="outline"
                        size="sm"
                        disabled={otp.join("").length !== 6}
                      >
                        <Copy className="size-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Completion Success */}
          {currentStep === 4 && (
            <div className="space-y-6 py-4">
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Success Icon */}
                <div className="flex items-center justify-center size-16 rounded-full bg-green-100 dark:bg-green-900/20">
                  <Check className="size-8 text-green-600 dark:text-green-400" />
                </div>
                
                {/* Success Message */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">WhatsApp Connected Successfully!</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Your WhatsApp Business Account has been successfully linked to your phone number. You can now start using WhatsApp messaging in your agent.
                  </p>
                </div>

                {/* Connected Phone Number Info */}
                {selectedPhone && (
                  <div className="w-full p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium mb-1">Connected Phone Number</p>
                        <p className="text-sm font-mono text-muted-foreground text-left">
                          {selectedPhone.number}
                        </p>
                      </div>
                      <CheckCircle2 className="size-5 text-green-600 dark:text-green-400 shrink-0" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            {currentStep < 4 && (
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            )}
            {currentStep === 1 && (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="size-4 ml-2" />
              </Button>
            )}
            {currentStep === 2 && (
              <Button
                onClick={handleNext}
                disabled={!selectedPhoneNumber || mockPhoneNumbers.length === 0}
              >
                Next
                <ArrowRight className="size-4 ml-2" />
              </Button>
            )}
            {currentStep === 3 && (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="size-4 ml-2" />
              </Button>
            )}
            {currentStep === 4 && (
              <Button onClick={handleCancel} className="w-full sm:w-auto">
                Done
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarInset>
  );
}

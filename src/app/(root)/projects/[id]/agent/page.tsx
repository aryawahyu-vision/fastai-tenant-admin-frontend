"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ChevronDown, Save, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
];

export default function AgentPage() {
  const params = useParams();
  const projectId = params?.id as string;

  const [systemPrompt, setSystemPrompt] = useState("");
  const [firstMessage, setFirstMessage] = useState("");
  const [defaultLanguage, setDefaultLanguage] = useState<Language>(languages[0]);
  const [additionalLanguages, setAdditionalLanguages] = useState<Language[]>([]);
  const [isLanguagePopoverOpen, setIsLanguagePopoverOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const systemPromptRef = useRef<HTMLTextAreaElement>(null);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Simulate API call - in a real app, this would save to your backend
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const agentData = {
        systemPrompt,
        firstMessage,
        defaultLanguage: defaultLanguage.code,
        additionalLanguages: additionalLanguages.map((lang) => lang.code),
      };
      
      console.log("Saving agent data:", agentData);
      // TODO: Replace with actual API call
      // await saveAgent(projectId, agentData);
      
      // Show success message (you can add a toast notification here)
      alert("Agent settings saved successfully!");
    } catch (error) {
      console.error("Error saving agent:", error);
      alert("Failed to save agent settings. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all changes? This will discard all unsaved modifications.")) {
      setSystemPrompt("");
      setFirstMessage("");
      setDefaultLanguage(languages[0]);
      setAdditionalLanguages([]);
    }
  };

  const handleSystemPromptKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "{" && e.shiftKey) {
      // User typed {{ - insert variable placeholder
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue =
        systemPrompt.substring(0, start) +
        "{{variable_name}}" +
        systemPrompt.substring(end);
      setSystemPrompt(newValue);
      // Set cursor position after the inserted text
      setTimeout(() => {
        if (systemPromptRef.current) {
          const newPosition = start + "{{variable_name}}".length;
          systemPromptRef.current.setSelectionRange(newPosition, newPosition);
          systemPromptRef.current.focus();
        }
      }, 0);
    }
  };

  const toggleLanguage = (language: Language) => {
    if (language.code === defaultLanguage.code) {
      return; // Can't deselect default language
    }

    setAdditionalLanguages((prev) => {
      const isSelected = prev.some((lang) => lang.code === language.code);
      if (isSelected) {
        return prev.filter((lang) => lang.code !== language.code);
      } else {
        return [...prev, language];
      }
    });
  };

  const isLanguageSelected = (language: Language) => {
    return (
      language.code === defaultLanguage.code ||
      additionalLanguages.some((lang) => lang.code === language.code)
    );
  };

  const selectedLanguagesCount = additionalLanguages.length;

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
                Agent Builder
                </h1>
                <p className="text-sm text-muted-foreground">
                Configure your AI agent's behavior, prompts, and language settings.
              </p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="prompt" className="w-full">
              <TabsList>
                <TabsTrigger value="prompt">Prompt</TabsTrigger>
                <TabsTrigger value="knowledge-base">Knowledge Base</TabsTrigger>
                <TabsTrigger value="tool-functions">Tool Functions</TabsTrigger>
              </TabsList>

              {/* Prompt Tab */}
              <TabsContent value="prompt" className="mt-6">
                {/* Two Column Layout */}
                <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Section */}
              <div className="space-y-6 col-span-8">
                {/* First Message */}
                <Card className="shadow-none border-0 bg-transparent">
                  <CardHeader className="p-0">
                    <CardTitle>First Message</CardTitle>
                    <CardDescription>
                      The first message the agent will say. If empty, the agent will wait for the user to start the conversation.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Textarea
                      value={firstMessage}
                      onChange={(e) => setFirstMessage(e.target.value)}
                      placeholder="Hello! How can I help you today?"
                      className="min-h-[100px]"
                    />
                  </CardContent>
                </Card>
                
                {/* System Prompt */}
                <Card className="shadow-none border-0 bg-transparent">
                  <CardHeader className="p-0">
                    <CardTitle>System Prompt</CardTitle>
                    <CardDescription>
                      Define the agent's behavior, personality, and instructions.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 p-0">
                    <Textarea
                      ref={systemPromptRef}
                      value={systemPrompt}
                      onChange={(e) => setSystemPrompt(e.target.value)}
                      onKeyDown={handleSystemPromptKeyDown}
                      placeholder="You are a helpful assistant..."
                      className="min-h-[200px] text-sm"
                    />
                    <p className="text-xs text-muted-foreground">
                      Type <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">{"{{"}</kbd> to add variables
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Right Section */}
              <div className="space-y-6 col-span-4">
                {/* Language Selection */}
                <Card className="shadow-none border-0 bg-transparent">
                  <CardHeader className="p-0">
                    <CardTitle>Languages</CardTitle>
                    <CardDescription>
                      Choose the default and additional languages the agent will communicate in.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 p-0">
                    {/* Default Language */}
                    <div className="space-y-2">
                      <Label>Default Language</Label>
                      <Popover open={isLanguagePopoverOpen} onOpenChange={setIsLanguagePopoverOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-between shadow-none border-1"
                            onClick={() => setIsLanguagePopoverOpen(true)}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{defaultLanguage.flag}</span>
                              <span>{defaultLanguage.name}</span>
                            </div>
                            <ChevronDown className="size-4 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[300px] p-0" align="start">
                          <div className="max-h-[300px] overflow-y-auto">
                            {languages.map((language) => (
                              <button
                                key={language.code}
                                onClick={() => {
                                  // If selecting a different language as default, move current default to additional
                                  if (language.code !== defaultLanguage.code) {
                                    setAdditionalLanguages((prev) => {
                                      const newAdditional = prev.filter(
                                        (lang) => lang.code !== defaultLanguage.code
                                      );
                                      return [...newAdditional, defaultLanguage];
                                    });
                                    setDefaultLanguage(language);
                                  }
                                  setIsLanguagePopoverOpen(false);
                                }}
                                className={cn(
                                  "w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-accent transition-colors",
                                  defaultLanguage.code === language.code && "bg-accent"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">{language.flag}</span>
                                  <span>{language.name}</span>
                                </div>
                                {defaultLanguage.code === language.code && (
                                  <Check className="size-4 text-primary" />
                                )}
                              </button>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Additional Languages */}
                    <div className="space-y-2">
                      <Label>Additional Languages</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-between shadow-none border-1"
                          >
                            <div className="flex items-center gap-2">
                              {additionalLanguages.length > 0 ? (
                                <div className="flex items-center gap-1">
                                  {additionalLanguages.slice(0, 3).map((lang) => (
                                    <span key={lang.code} className="text-lg">
                                      {lang.flag}
                                    </span>
                                  ))}
                                  {additionalLanguages.length > 3 && (
                                    <span className="text-xs text-muted-foreground">
                                      +{additionalLanguages.length - 3}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-muted-foreground">
                                  Select additional languages
                                </span>
                              )}
                            </div>
                            <ChevronDown className="size-4 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[300px] p-0" align="start">
                          <div className="max-h-[300px] overflow-y-auto">
                            {languages.map((language) => (
                              <button
                                key={language.code}
                                onClick={() => toggleLanguage(language)}
                                disabled={language.code === defaultLanguage.code}
                                className={cn(
                                  "w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-accent transition-colors",
                                  isLanguageSelected(language) && "bg-accent",
                                  language.code === defaultLanguage.code && "opacity-50 cursor-not-allowed"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">{language.flag}</span>
                                  <span>{language.name}</span>
                                </div>
                                {isLanguageSelected(language) && (
                                  <Check className="size-4 text-primary" />
                                )}
                              </button>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>
                      {additionalLanguages.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {additionalLanguages.map((language) => (
                            <div
                              key={language.code}
                              className="inline-flex items-center gap-1.5 px-2 py-1 bg-muted rounded-md text-xs"
                            >
                              <span className="text-sm">{language.flag}</span>
                              <span>{language.name}</span>
                              <button
                                onClick={() =>
                                  setAdditionalLanguages((prev) =>
                                    prev.filter((lang) => lang.code !== language.code)
                                  )
                                }
                                className="hover:text-destructive transition-colors ml-1"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
                </div>
              </TabsContent>

              {/* Knowledge Base Tab */}
              <TabsContent value="knowledge-base" className="mt-6">
                <div className="py-8">
                  <p className="text-sm text-muted-foreground">
                    Knowledge Base configuration will go here.
                  </p>
                </div>
              </TabsContent>

              {/* Tool Functions Tab */}
              <TabsContent value="tool-functions" className="mt-6">
                <div className="py-8">
                  <p className="text-sm text-muted-foreground">
                    Tool Functions configuration will go here.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 z-50">
          <div className="flex items-center gap-3">
            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="shadow-lg hover:shadow-xl transition-shadow"
            >
              <RotateCcw className="size-4 mr-2" />
              Reset
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              size="lg"
              className="shadow-lg hover:shadow-xl transition-shadow"
            >
              <Save className="size-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
            </div>
          </div>
      </div>
    </SidebarInset>
  );
}

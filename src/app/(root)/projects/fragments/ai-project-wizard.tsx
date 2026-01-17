"use client";

import { useState } from "react";
import { AIProjectChat } from "./ai-project-chat";
import { BotBlueprintSummary } from "./bot-blueprint-summary";
import { BotCreationSuccess } from "./bot-creation-success";

interface BotBlueprintData {
  botGoal: string;
  targetUsers: string;
  tone: string;
  capabilities: string[];
  integrations: string[];
}

interface CreatedBot {
  id: string;
  name: string;
}

interface AIProjectWizardProps {
  onConfirm?: (data: BotBlueprintData) => void;
  onCreateSuccess?: (bot: CreatedBot) => void;
}

export function AIProjectWizard({ onConfirm, onCreateSuccess }: AIProjectWizardProps) {
  const [step, setStep] = useState<"chat" | "blueprint" | "success">("chat");
  const [blueprintData, setBluePrintData] = useState<BotBlueprintData | null>(null);
  const [createdBot, setCreatedBot] = useState<CreatedBot | null>(null);

  const handleGenerate = () => {
    // Simulate generating blueprint data from chat conversation
    // In a real app, this would analyze the conversation and extract structured data
    const mockData: BotBlueprintData = {
      botGoal: "E-commerce customer support and order management",
      targetUsers: "Online shoppers and customers seeking product information",
      tone: "Friendly, concise, brand-aligned",
      capabilities: [
        "Answer FAQs",
        "Place orders",
        "Generate payment links",
        "Track order status",
        "Product recommendations",
      ],
      integrations: ["Payment Gateway", "Order Management System", "Inventory Database"],
    };

    setBluePrintData(mockData);
    setStep("blueprint");
  };

  const handleRefine = (aspect: string) => {
    // Switch back to chat to refine a specific aspect
    setStep("chat");
    // In a real app, you might want to pre-populate the chat with context about what to refine
  };

  const handleConfirm = async () => {
    if (blueprintData) {
      // Simulate bot creation
      // In a real app, this would call your API to create the bot
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const newBot: CreatedBot = {
        id: Date.now().toString(), // Mock ID - in real app, this comes from API
        name: blueprintData.botGoal.split(" ").slice(0, 3).join(" ") || "My AI Bot",
      };
      
      setCreatedBot(newBot);
      onConfirm?.(blueprintData);
      onCreateSuccess?.(newBot);
      setStep("success");
    }
  }

  if (step === "success" && createdBot) {
    return (
      <BotCreationSuccess
        botName={createdBot.name}
        botId={createdBot.id}
      />
    );
  }

  if (step === "blueprint" && blueprintData) {
    return (
      <BotBlueprintSummary
        data={blueprintData}
        onRefine={handleRefine}
        onConfirm={handleConfirm}
      />
    );
  }

  return <AIProjectChat onGenerate={handleGenerate} />;
}

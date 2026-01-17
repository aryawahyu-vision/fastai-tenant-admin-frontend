"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Sparkles, Users, Heart, Zap, Plug } from "lucide-react";

interface BotBlueprintData {
    botGoal: string;
    targetUsers: string;
    tone: string;
    capabilities: string[];
    integrations: string[];
}

interface BotBlueprintSummaryProps {
    data: BotBlueprintData;
    onRefine?: (aspect: string) => void;
    onConfirm?: () => void;
}

export function BotBlueprintSummary({
    data,
    onRefine,
    onConfirm,
}: BotBlueprintSummaryProps) {
    const cards = [
        {
            id: "bot-goal",
            title: "Bot Goal",
            icon: Sparkles,
            content: data.botGoal,
            description: "The primary purpose of your bot",
        },
        {
            id: "target-users",
            title: "Target Users",
            icon: Users,
            content: data.targetUsers,
            description: "Who will interact with this bot",
        },
        {
            id: "tone",
            title: "Tone & Personality",
            icon: Heart,
            content: data.tone,
            description: "How your bot communicates",
        },
        {
            id: "capabilities",
            title: "Capabilities",
            icon: Zap,
            content: data.capabilities.join(", "),
            description: "What your bot can do",
            isList: true,
        },
        {
            id: "integrations",
            title: "Integrations Detected",
            icon: Plug,
            content: data.integrations.length > 0 ? data.integrations.join(", ") : "None",
            description: "External systems connected",
            isList: true,
        },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* Content Area */}
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
                <div>
                    <h2 className="text-xl font-semibold">Bot Blueprint</h2>
                    <p className="text-sm text-muted-foreground">Review and refine your bot configuration</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Card key={card.id} className="relative">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-md">
                                                <Icon className="size-4" />
                                            </div>
                                            <CardTitle className="text-base">{card.title}</CardTitle>
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {card.description}
                                    </p>
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <div className="mb-4">
                                        <p className="text-sm leading-relaxed text-foreground">
                                            {card.content || "Not specified"}
                                        </p>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onRefine?.(card.id)}
                                        className="w-full"
                                    >
                                        <MessageSquare className="size-3.5 mr-2" />
                                        Refine via chat
                                    </Button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 bg-muted/30">
                <div className="flex flex-col gap-3">
                    <Button
                        onClick={onConfirm}
                        size="lg"
                        className="w-full sm:w-auto shrink-0"
                    >
                        <Sparkles className="size-4 mr-2" />
                        Confirm & Create Bot
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                        Review all aspects above. You can refine any section before creating your bot.
                    </p>
                </div>
            </div>
        </div>
    );
}

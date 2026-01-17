"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Settings, Rocket, ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { getInitials } from "@/lib/utils";

interface BotCreationSuccessProps {
  botName: string;
  botId?: string;
  onTestBot?: () => void;
  onCustomizeBot?: () => void;
  onDeployToChannel?: () => void;
}

export function BotCreationSuccess({
  botName,
  botId,
  onTestBot,
  onCustomizeBot,
  onDeployToChannel,
}: BotCreationSuccessProps) {
  const router = useRouter();

  const handleCustomizeBot = () => {
    if (botId) {
      router.push(`/projects/${botId}/agent`);
    }
    onCustomizeBot?.();
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-semibold">Bot Created Successfully!</h2>
          <p className="text-sm text-muted-foreground">Your AI bot is ready. Let's get it up and running.</p>
        </div>

        <Card className="cursor-pointer transition-colors hover:bg-accent/50 p-0 shadow-none">
          <CardContent className="flex items-center gap-3 p-4">
            <Avatar className="h-10 w-10 shrink-0 rounded-lg">
              <AvatarFallback className="text-white rounded-lg bg-primary">
                {getInitials(botName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-1 flex-col gap-0.5 min-w-0">
              <h3 className="text-sm font-medium truncate">{botName}</h3>
              <p className="text-xs text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, earum.</p>
            </div>
          </CardContent>
        </Card>

        <div>
          <h3 className="text-base font-semibold mb-4">Next Steps</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {/* Customize Bot */}
            <Card 
              className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 group"
              onClick={handleCustomizeBot}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-purple-500/10 text-purple-600 dark:text-purple-400 flex size-12 items-center justify-center rounded-lg group-hover:bg-purple-500/20 transition-colors">
                    <Settings className="size-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Customize Bot</h4>
                    <p className="text-xs text-muted-foreground mb-4">
                      Configure settings, prompts, and behavior
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Deploy to Channel */}
            <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 group">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-green-500/10 text-green-600 dark:text-green-400 flex size-12 items-center justify-center rounded-lg group-hover:bg-green-500/20 transition-colors">
                    <Rocket className="size-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Deploy to Channel</h4>
                    <p className="text-xs text-muted-foreground mb-4">
                      Connect your bot to WhatsApp, Web, or Telegram
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t px-6 py-3 bg-muted/30">
        <p className="text-xs text-muted-foreground text-center">
          Your bot is ready to use. Start with testing or customize it further.
        </p>
      </div>
    </div>
  );
}

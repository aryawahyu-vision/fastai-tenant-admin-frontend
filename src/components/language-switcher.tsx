"use client";

import { useLanguage, type LanguageCode } from "@/contexts/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const languageLabels: Record<LanguageCode, string> = {
  en: "English",
  zh: "Chinese - Mandarin",
  ms: "Bahasa Malaysia",
  id: "Bahasa Indonesia",
  ta: "Tamil",
  ja: "Japanese",
  th: "Thai",
  yue: "Cantonese",
};

const languageIcons: Record<LanguageCode, string> = {
  en: "🇬🇧",
  zh: "🇨🇳",
  ms: "🇲🇾",
  id: "🇮🇩",
  ta: "🇮🇳",
  ja: "🇯🇵",
  th: "🇹🇭",
  yue: "🇭🇰",
};

interface LanguageSwitcherProps {
  className?: string;
  variant?: "default" | "ghost" | "outline" | "white";
  size?: "default" | "sm" | "lg";
}

export function LanguageSwitcher({
  className,
  variant = "white",
  size = "default",
}: LanguageSwitcherProps) {
  const { currentLanguage, setLanguage, supportedLanguages } = useLanguage();

  const currentLanguageLabel = languageLabels[currentLanguage];
  const currentLanguageIcon = languageIcons[currentLanguage];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={cn("justify-between gap-2 border", className)}
        >
          <div className="flex items-center gap-2">
            <span className="text-base leading-none">{currentLanguageIcon}</span>
            <span className="text-sm">{currentLanguageLabel}</span>
          </div>
          <ChevronDown className="size-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
          Language
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={currentLanguage}
          onValueChange={(value) => setLanguage(value as LanguageCode)}
        >
          {supportedLanguages.map((langCode) => (
            <DropdownMenuRadioItem
              key={langCode}
              value={langCode}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-base leading-none">{languageIcons[langCode]}</span>
                <span>{languageLabels[langCode]}</span>
              </div>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

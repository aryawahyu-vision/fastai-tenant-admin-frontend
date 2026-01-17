"use client";

import { useState } from "react";
import Link from "next/link";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Sparkles, FileText } from "lucide-react";
import { AIProjectWizard } from "./fragments/ai-project-wizard";
import { getInitials } from "@/lib/utils";

// Mock data - in a real app, this would come from an API
const mockProjects = [
  {
    id: "1",
    name: "E-commerce Assistant",
    lastEdited: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    color: "#3b82f6", // blue
  },
  // {
  //   id: "2",
  //   name: "Customer Support Bot",
  //   lastEdited: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
  //   color: "#10b981", // green
  // },
  // {
  //   id: "3",
  //   name: "Sales Lead Generator",
  //   lastEdited: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
  //   color: "#a855f7", // purple
  // },
  // {
  //   id: "4",
  //   name: "FAQ Chatbot",
  //   lastEdited: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
  //   color: "#f97316", // orange
  // },
  // {
  //   id: "5",
  //   name: "Product Recommender",
  //   lastEdited: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  //   color: "#ec4899", // pink
  // },
];

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
}

export default function Projects() {
  const projectCount = mockProjects.length;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAIDialogOpen, setIsAIDialogOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Project Name:", projectName);
    console.log("Project Description:", projectDescription);
    // Reset form and close dialog
    setProjectName("");
    setProjectDescription("");
    setIsDialogOpen(false);
  };

  return (
    <SidebarInset>
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="mx-auto max-w-7xl w-full">
          <div className="flex items-center gap-2 mb-2 md:hidden">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  All Projects ({projectCount})
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage and organize your AI agent projects. Create new agents to
                  boost your sales and customer engagement.
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full sm:w-auto font-semibold">
                    <Plus className="size-4" />
                    Add Project
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => setIsAIDialogOpen(true)}>
                    <Sparkles className="size-4 mr-2" />
                    Create using AI
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setIsDialogOpen(true)}>
                    <FileText className="size-4 mr-2" />
                    Create from scratch
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Create Project Dialog - From Scratch */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent>
                <form onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle>Create New Project</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4 mt-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        placeholder="Enter project name"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Enter project description"
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        rows={4}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsDialogOpen(false);
                        setProjectName("");
                        setProjectDescription("");
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">Create Project</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>

            {/* Create Project Dialog - Using AI */}
            <Dialog open={isAIDialogOpen} onOpenChange={setIsAIDialogOpen}>
              <DialogContent className="max-w-4xl h-[85vh] max-h-[800px] flex flex-col p-0 gap-0">
                <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
                  <DialogTitle className="flex items-center gap-2 text-xl">
                    <Sparkles className="size-5 text-primary" />
                    Create Project using AI
                  </DialogTitle>
                  <p className="text-sm text-muted-foreground mt-1.5">
                    Describe your bot and I'll help you create it step by step
                  </p>
                </DialogHeader>
                <div className="flex-1 overflow-hidden min-h-0">
                  <AIProjectWizard
                    onConfirm={(data) => {
                      // Handle bot creation confirmation
                      console.log("Bot blueprint confirmed:", data);
                    }}
                    onCreateSuccess={(bot) => {
                      // Handle successful bot creation
                      console.log("Bot created successfully:", bot);
                      // Keep dialog open to show success screen
                      // In a real app, you might want to refresh the projects list
                    }}
                  />
                </div>
              </DialogContent>
            </Dialog>

            {/* Project Cards Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}/agent`}>
                  <Card className="cursor-pointer transition-colors hover:bg-accent/50 p-0 shadow-none">
                    <CardContent className="flex items-center gap-3 p-4">
                    <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                      <AvatarFallback
                        className="text-white rounded-lg"
                        style={{ backgroundColor: project.color }}
                      >
                        {getInitials(project.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                      <h3 className="text-sm font-medium truncate">{project.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        Last edited {formatTimeAgo(project.lastEdited)}
                      </p>
                    </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

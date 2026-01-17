"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@/components/ui/empty";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Wrench, Plus, Webhook, FileText, Plug } from "lucide-react";

interface ToolFunction {
  id: string;
  name: string;
  description: string;
  createdBy: string;
}

// Mock data - in a real app, this would come from an API
const mockToolFunctions: ToolFunction[] = [];

export default function ToolFunctionsPage() {
  const params = useParams();
  const projectId = params?.id as string;
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredToolFunctions = useMemo(() => {
    if (!searchQuery.trim()) {
      return mockToolFunctions;
    }

    const query = searchQuery.toLowerCase();
    return mockToolFunctions.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.createdBy.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleAddTool = () => {
    setIsDialogOpen(true);
  };

  const handleToolTypeSelect = (toolType: string) => {
    // TODO: Implement tool type selection
    console.log("Selected tool type:", toolType);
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
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
              <h1 className="text-2xl font-semibold tracking-tight mb-2">
                Tool Functions
              </h1>
              <p className="text-sm text-muted-foreground">
                Configure and manage tool functions for your agent.
              </p>
            </div>
              <Button onClick={handleAddTool}>
                <Plus className="size-4 mr-2" />
                Add Tool
              </Button>
            </div>

            {/* Search */}
            <div className="mb-6">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Table */}
            {filteredToolFunctions.length > 0 ? (
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Created By</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredToolFunctions.map((tool) => (
                      <TableRow key={tool.id}>
                        <TableCell className="font-medium">
                          {tool.name}
                        </TableCell>
                        <TableCell>{tool.description}</TableCell>
                        <TableCell>{tool.createdBy}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ) : (
              <Card>
                <Empty>
                  <EmptyMedia variant="icon">
                    <Wrench className="size-6" />
                  </EmptyMedia>
                  <EmptyHeader>
                    <EmptyTitle>
                      {searchQuery
                        ? "No tools found"
                        : "No tool functions yet"}
                    </EmptyTitle>
                    <EmptyDescription>
                      {searchQuery
                        ? "Try adjusting your search query to find tools."
                        : "Get started by creating your first tool function."}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </Card>
            )}

            {/* Add Tool Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="lg:min-w-3xl max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Add New Tool</DialogTitle>
                  <DialogDescription>
                    Select a tool type to create for your agent.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <div className="grid gap-4 lg:grid-cols-3">
                    {/* Webhook Tool Card */}
                    <Card
                      className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 p-0"
                      onClick={() => handleToolTypeSelect("webhook")}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4">
                          <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                            <AvatarFallback className="bg-primary/10 text-primary rounded-lg">
                              <Webhook className="size-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm mb-1">
                              Webhook Tool
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              Connect to external APIs via webhooks.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Static Tool Card */}
                    <Card
                      className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 p-0"
                      onClick={() => handleToolTypeSelect("static")}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4">
                          <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                            <AvatarFallback className="bg-primary/10 text-primary rounded-lg">
                              <FileText className="size-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm mb-1">
                              Static Tool
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              Create custom functions with static responses.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Integration Tool Card */}
                    <Card
                      className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 p-0"
                      onClick={() => handleToolTypeSelect("integration")}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4">
                          <Avatar className="h-10 w-10 shrink-0 rounded-lg">
                            <AvatarFallback className="bg-primary/10 text-primary rounded-lg">
                              <Plug className="size-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm mb-1">
                              Integration Tool
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              Connect to third-party services.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

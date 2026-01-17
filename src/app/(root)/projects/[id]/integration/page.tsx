"use client";

import { useState, useMemo } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plug, Plus, Calendar } from "lucide-react";

interface Integration {
  id: string;
  name: string;
  createdBy: string;
  dateCreated: Date;
}

// Mock data - in a real app, this would come from an API
const mockIntegrations: Integration[] = [];

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export default function IntegrationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredIntegrations = useMemo(() => {
    if (!searchQuery.trim()) {
      return mockIntegrations;
    }

    const query = searchQuery.toLowerCase();
    return mockIntegrations.filter(
      (integration) =>
        integration.name.toLowerCase().includes(query) ||
        integration.createdBy.toLowerCase().includes(query)
    );
  }, [searchQuery]);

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
                  Integration
                </h1>
                <p className="text-sm text-muted-foreground">
                  Configure integrations for your AI agent.
                </p>
              </div>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="size-4 mr-2" />
                Add Integration
              </Button>
            </div>

            {/* Search */}
            <div className="mb-6">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search integrations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Table */}
            {filteredIntegrations.length > 0 ? (
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Created By</TableHead>
                      <TableHead>Date Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredIntegrations.map((integration) => (
                      <TableRow key={integration.id}>
                        <TableCell className="font-medium">
                          {integration.name}
                        </TableCell>
                        <TableCell>{integration.createdBy}</TableCell>
                        <TableCell>{formatDate(integration.dateCreated)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ) : (
              <Card>
                <Empty>
                  <EmptyMedia variant="icon">
                    <Plug className="size-6" />
                  </EmptyMedia>
                  <EmptyHeader>
                    <EmptyTitle>
                      {searchQuery
                        ? "No integrations found"
                        : "No integrations yet"}
                    </EmptyTitle>
                    <EmptyDescription>
                      {searchQuery
                        ? "Try adjusting your search query to find integrations."
                        : "Get started by creating your first integration."}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </Card>
            )}

            {/* Add Integration Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="lg:min-w-3xl max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Add New Integration</DialogTitle>
                  <DialogDescription>
                    Select an integration platform to connect with your AI agent.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <div className="grid gap-4 lg:grid-cols-3">
                    {/* Google Calendar Card */}
                    <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 p-0">
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4">
                          <Avatar className="h-6 w-6 shrink-0 rounded-lg">
                            <AvatarImage src="/images/logo/ic-google-calendar.png" alt="Google Calendar" />
                            <AvatarFallback className="bg-white border border-border rounded-lg">GC</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm mb-1">
                              Google Calendar
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              Schedule meetings and manage appointments.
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

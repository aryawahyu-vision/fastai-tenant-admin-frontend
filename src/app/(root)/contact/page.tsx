"use client";

import { useState, useRef, useEffect } from "react";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Plus, Upload, MoreVertical, X, Tag, Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Customer {
  id: string;
  name: string;
  email: string;
  tags: string[];
  createdAt: string;
}

const sampleCustomers: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    tags: ["VIP", "Wholesale"],
    createdAt: "2024-09-01",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    tags: ["Retail"],
    createdAt: "2024-10-12",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    tags: ["VIP", "Enterprise"],
    createdAt: "2024-08-15",
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice@example.com",
    tags: ["Retail", "Active"],
    createdAt: "2024-11-01",
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie@example.com",
    tags: ["Wholesale"],
    createdAt: "2024-07-20",
  },
  {
    id: "6",
    name: "Diana Prince",
    email: "diana@example.com",
    tags: ["VIP", "Retail", "Active"],
    createdAt: "2024-10-05",
  },
  {
    id: "7",
    name: "Edward Norton",
    email: "edward@example.com",
    tags: ["Enterprise"],
    createdAt: "2024-09-18",
  },
  {
    id: "8",
    name: "Fiona Apple",
    email: "fiona@example.com",
    tags: ["Trial"],
    createdAt: "2024-11-10",
  },
  {
    id: "9",
    name: "George Lucas",
    email: "george@example.com",
    tags: ["VIP", "Enterprise"],
    createdAt: "2024-08-30",
  },
  {
    id: "10",
    name: "Helen Keller",
    email: "helen@example.com",
    tags: ["Retail", "Active"],
    createdAt: "2024-10-22",
  },
  {
    id: "11",
    name: "Ian McKellen",
    email: "ian@example.com",
    tags: ["Wholesale", "Active"],
    createdAt: "2024-09-12",
  },
  {
    id: "12",
    name: "Julia Roberts",
    email: "julia@example.com",
    tags: ["VIP"],
    createdAt: "2024-11-05",
  },
];

export default function ContactPage() {
  const [selectedCustomers, setSelectedCustomers] = useState<Set<string>>(
    new Set()
  );
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers);
  const [editingTagsFor, setEditingTagsFor] = useState<string | null>(null);
  const [newTagInput, setNewTagInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const inputRef = useRef<HTMLInputElement>(null);

  // Get all unique tags from customers
  const allTags = Array.from(
    new Set(customers.flatMap((customer) => customer.tags))
  ).sort();

  // Filter customers based on search and tags
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      searchQuery === "" ||
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.size === 0 ||
      customer.tags.some((tag) => selectedTags.has(tag));

    return matchesSearch && matchesTags;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedTags]);

  const toggleCustomerSelection = (customerId: string) => {
    const newSelection = new Set(selectedCustomers);
    if (newSelection.has(customerId)) {
      newSelection.delete(customerId);
    } else {
      newSelection.add(customerId);
    }
    setSelectedCustomers(newSelection);
  };

  const toggleSelectAll = () => {
    if (selectedCustomers.size === paginatedCustomers.length) {
      setSelectedCustomers(new Set());
    } else {
      setSelectedCustomers(new Set(paginatedCustomers.map((c) => c.id)));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isAllSelected =
    paginatedCustomers.length > 0 &&
    selectedCustomers.size === paginatedCustomers.length;
  const isIndeterminate =
    selectedCustomers.size > 0 &&
    selectedCustomers.size < paginatedCustomers.length;

  const updateCustomerTags = (customerId: string, newTags: string[]) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === customerId
          ? { ...customer, tags: newTags }
          : customer
      )
    );
  };

  const removeTag = (customerId: string, tagToRemove: string) => {
    const customer = customers.find((c) => c.id === customerId);
    if (customer) {
      const newTags = customer.tags.filter((tag) => tag !== tagToRemove);
      updateCustomerTags(customerId, newTags);
    }
  };

  const addTag = (customerId: string, tagToAdd: string) => {
    if (!tagToAdd.trim()) return;
    const customer = customers.find((c) => c.id === customerId);
    if (customer && !customer.tags.includes(tagToAdd.trim())) {
      const newTags = [...customer.tags, tagToAdd.trim()];
      updateCustomerTags(customerId, newTags);
    }
    setNewTagInput("");
  };

  const handleNewTagKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    customerId: string
  ) => {
    if (e.key === "Enter" && newTagInput.trim()) {
      e.preventDefault();
      addTag(customerId, newTagInput);
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    if (editingTagsFor && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editingTagsFor]);

  const toggleTagFilter = (tag: string) => {
    const newSelectedTags = new Set(selectedTags);
    if (newSelectedTags.has(tag)) {
      newSelectedTags.delete(tag);
    } else {
      newSelectedTags.add(tag);
    }
    setSelectedTags(newSelectedTags);
  };

  const clearTagFilters = () => {
    setSelectedTags(new Set());
  };

  return (
    <SidebarInset>
      <div className="flex flex-1 flex-col h-screen">
        <div className="flex items-center gap-2 p-4 border-b md:hidden">
          <SidebarTrigger className="-ml-1" />
        </div>
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl w-full">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Contacts
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage and segment your contacts
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="size-4 mr-2" />
                  Import
                </Button>
                <Button size="sm">
                  <Plus className="size-4 mr-2" />
                  Add Contact
                </Button>
              </div>
            </div>

            {/* Search and Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto">
                    <Filter className="size-4 mr-2" />
                    Filter by Tag
                    {selectedTags.size > 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center"
                      >
                        {selectedTags.size}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {allTags.length > 0 ? (
                    <>
                      {allTags.map((tag) => (
                        <DropdownMenuItem
                          key={tag}
                          onSelect={(e) => {
                            e.preventDefault();
                            toggleTagFilter(tag);
                          }}
                          className="cursor-pointer"
                        >
                          <div className="flex items-center gap-2 w-full">
                            <Checkbox
                              checked={selectedTags.has(tag)}
                              onCheckedChange={() => toggleTagFilter(tag)}
                            />
                            <span>{tag}</span>
                          </div>
                        </DropdownMenuItem>
                      ))}
                      {selectedTags.size > 0 && (
                        <>
                          <div className="border-t my-1" />
                          <DropdownMenuItem
                            onSelect={(e) => {
                              e.preventDefault();
                              clearTagFilters();
                            }}
                            className="cursor-pointer text-muted-foreground"
                          >
                            Clear filters
                          </DropdownMenuItem>
                        </>
                      )}
                    </>
                  ) : (
                    <DropdownMenuItem disabled>
                      No tags available
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Customer Table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={isAllSelected}
                          onCheckedChange={toggleSelectAll}
                          aria-label="Select all"
                        />
                      </TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Tags</TableHead>
                      <TableHead>Created Date</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedCustomers.length > 0 ? (
                      paginatedCustomers.map((customer) => (
                      <TableRow
                        key={customer.id}
                        className={cn(
                          selectedCustomers.has(customer.id) && "bg-muted/50"
                        )}
                      >
                        <TableCell>
                          <Checkbox
                            checked={selectedCustomers.has(customer.id)}
                            onCheckedChange={() =>
                              toggleCustomerSelection(customer.id)
                            }
                            aria-label={`Select ${customer.name}`}
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          {customer.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {customer.email}
                        </TableCell>
                        <TableCell>
                          <Popover
                            open={editingTagsFor === customer.id}
                            onOpenChange={(open) => {
                              setEditingTagsFor(open ? customer.id : null);
                              if (!open) setNewTagInput("");
                            }}
                          >
                            <PopoverTrigger asChild>
                              <button
                                type="button"
                                className="flex flex-wrap gap-1 min-h-[24px] w-full text-left hover:bg-muted/50 rounded-md p-1 transition-colors"
                              >
                                {customer.tags.length > 0 ? (
                                  customer.tags.map((tag) => (
                                    <Badge
                                      key={tag}
                                      variant="secondary"
                                      className="text-xs"
                                    >
                                      {tag}
                                    </Badge>
                                  ))
                                ) : (
                                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Tag className="size-3" />
                                    Add tags
                                  </span>
                                )}
                              </button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-80 p-3"
                              align="start"
                              onOpenAutoFocus={(e) => e.preventDefault()}
                            >
                              <div className="space-y-3">
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">
                                    Tags
                                  </label>
                                  <div className="flex flex-wrap gap-1.5 h-full p-2 border rounded-md">
                                    {customer.tags.length > 0 ? (
                                      customer.tags.map((tag) => (
                                        <Badge
                                          key={tag}
                                          variant="secondary"
                                          className="text-xs pr-1 h-full"
                                        >
                                          {tag}
                                          <button
                                            type="button"
                                            onClick={() =>
                                              removeTag(customer.id, tag)
                                            }
                                            className="ml-1 hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                                            aria-label={`Remove ${tag}`}
                                          >
                                            <X className="size-3" />
                                          </button>
                                        </Badge>
                                      ))
                                    ) : (
                                      <span className="text-xs text-muted-foreground">
                                        No tags
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-medium">
                                    Add Tag
                                  </label>
                                  <div className="flex gap-2">
                                    <Input
                                      ref={inputRef}
                                      value={newTagInput}
                                      onChange={(e) =>
                                        setNewTagInput(e.target.value)
                                      }
                                      onKeyDown={(e) =>
                                        handleNewTagKeyDown(e, customer.id)
                                      }
                                      placeholder="Type tag name..."
                                      className="h-8 text-sm"
                                    />
                                    <Button
                                      size="sm"
                                      onClick={() =>
                                        addTag(customer.id, newTagInput)
                                      }
                                      disabled={!newTagInput.trim()}
                                    >
                                      <Plus className="size-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </PopoverContent>
                          </Popover>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(customer.createdAt)}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreVertical className="size-4" />
                                <span className="sr-only">Open menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem>Duplicate</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="h-24 text-center text-muted-foreground"
                        >
                          No customers found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-muted-foreground w-full">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(endIndex, filteredCustomers.length)} of{" "}
                  {filteredCustomers.length} result
                </div>
                <Pagination className="justify-end">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) {
                            setCurrentPage(currentPage - 1);
                          }
                        }}
                        className={cn(
                          currentPage === 1 && "pointer-events-none opacity-50"
                        )}
                      />
                    </PaginationItem>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => {
                        // Show first page, last page, current page, and pages around current
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <PaginationItem key={page}>
                              <PaginationLink
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setCurrentPage(page);
                                }}
                                isActive={currentPage === page}
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          );
                        } else if (
                          page === currentPage - 2 ||
                          page === currentPage + 2
                        ) {
                          return (
                            <PaginationItem key={page}>
                              <PaginationEllipsis />
                            </PaginationItem>
                          );
                        }
                        return null;
                      }
                    )}
                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages) {
                            setCurrentPage(currentPage + 1);
                          }
                        }}
                        className={cn(
                          currentPage === totalPages &&
                            "pointer-events-none opacity-50"
                        )}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

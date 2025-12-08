"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react"
import { RequestDetailModal } from "./request-detail-modal"

interface ServiceRequest {
  id: string
  customer: string
  containerSize: string
  priority: "High" | "Medium" | "Low"
  status: "Pending" | "Assigned" | "In Progress"
  requestedAt: string
  address: string
  notes: string
  attachments: string[]
}

const requestsData: ServiceRequest[] = [
  {
    id: "REQ-001",
    customer: "Metro Build Co.",
    address: "1234 Industrial Ave",
    containerSize: "30yd",
    priority: "High",
    status: "Pending",
    requestedAt: "Today, 7:45 AM",
    notes:
      "Construction debris pickup — need large capacity container, access through back gate only. Contact site manager at ext 204.",
    attachments: ["site-photo.jpg", "access-map.pdf"],
  },
  {
    id: "REQ-002",
    customer: "Summit Apartments",
    address: "567 Summit Dr",
    containerSize: "20yd",
    priority: "High",
    status: "Pending",
    requestedAt: "Today, 8:12 AM",
    notes: "Overflow issue reported by building manager. Urgent pickup needed before 2pm.",
    attachments: ["overflow-photo.jpg"],
  },
  {
    id: "REQ-003",
    customer: "Liberty Hardware Supply",
    address: "890 Commerce St",
    containerSize: "10yd",
    priority: "Low",
    status: "Assigned",
    requestedAt: "Today, 8:30 AM",
    notes: "Scheduled weekly pickup — loading dock 3. Standard procedure.",
    attachments: [],
  },
  {
    id: "REQ-004",
    customer: "GreenWorks Landscaping",
    address: "234 Garden Way",
    containerSize: "40yd",
    priority: "Medium",
    status: "Pending",
    requestedAt: "Today, 9:00 AM",
    notes: "Heavy load expected from landscaping project. May need additional equipment.",
    attachments: ["project-details.pdf"],
  },
  {
    id: "REQ-005",
    customer: "East River Mall",
    address: "111 Mall Blvd",
    containerSize: "20yd",
    priority: "High",
    status: "In Progress",
    requestedAt: "Today, 9:15 AM",
    notes: "On-demand: container swap required. Current container full from weekend event.",
    attachments: ["container-photo.jpg", "swap-request.pdf"],
  },
  {
    id: "REQ-006",
    customer: "Riverside Medical",
    address: "500 Health Way",
    containerSize: "15yd",
    priority: "Medium",
    status: "Assigned",
    requestedAt: "Today, 9:30 AM",
    notes: "Medical waste pickup — follow standard protocol. Contact facilities at arrival.",
    attachments: ["protocol-doc.pdf"],
  },
  {
    id: "REQ-007",
    customer: "Tech Park Campus",
    address: "1000 Innovation Dr",
    containerSize: "30yd",
    priority: "Low",
    status: "Pending",
    requestedAt: "Today, 10:00 AM",
    notes: "Multiple containers in bay 2. Regular weekly service.",
    attachments: [],
  },
  {
    id: "REQ-008",
    customer: "Downtown Office Tower",
    address: "200 Main St",
    containerSize: "10yd",
    priority: "Medium",
    status: "Pending",
    requestedAt: "Today, 10:15 AM",
    notes: "Basement access required — coordinate with security. Use service elevator.",
    attachments: ["building-map.pdf"],
  },
]

const priorityColors = {
  High: "bg-destructive/10 text-destructive border-destructive/20",
  Medium: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  Low: "bg-muted text-muted-foreground border-muted",
}

const statusColors = {
  Pending: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  Assigned: "bg-primary/10 text-primary border-primary/20",
  "In Progress": "bg-accent/10 text-accent border-accent/20",
}

export function RequestsTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<"customer" | "priority" | "requestedAt">("requestedAt")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null)
  const itemsPerPage = 5

  // Filter and sort
  let filteredData = requestsData.filter((req) => {
    const matchesSearch =
      req.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || req.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Sort
  filteredData = [...filteredData].sort((a, b) => {
    const priorityOrder = { High: 0, Medium: 1, Low: 2 }
    if (sortField === "priority") {
      const diff = priorityOrder[a.priority] - priorityOrder[b.priority]
      return sortDirection === "asc" ? diff : -diff
    }
    const aVal = a[sortField]
    const bVal = b[sortField]
    const comparison = aVal.localeCompare(bVal)
    return sortDirection === "asc" ? comparison : -comparison
  })

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  return (
    <>
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Service Requests</CardTitle>
              <p className="text-sm text-muted-foreground">
                {filteredData.length} requests • {requestsData.filter((r) => r.status === "Pending").length} pending
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search requests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Assigned">Assigned</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort("customer")}
                      className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground cursor-pointer"
                    >
                      Customer
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>Container</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort("priority")}
                      className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground cursor-pointer"
                    >
                      Priority
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort("requestedAt")}
                      className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground cursor-pointer"
                    >
                      Requested
                      <ArrowUpDown className="ml-2 h-3 w-3" />
                    </Button>
                  </TableHead>
                  <TableHead className="w-[100px]">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((request) => (
                  <TableRow
                    key={request.id}
                    className="hover:bg-muted/30"
                  >
                    <TableCell className="font-mono text-xs">{request.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{request.customer}</p>
                        <p className="text-xs text-muted-foreground">{request.address}</p>
                      </div>
                    </TableCell>
                    <TableCell>{request.containerSize}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={priorityColors[request.priority]}>
                        {request.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusColors[request.status]}>
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{request.requestedAt}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedRequest(request)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} requests
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? "bg-accent text-accent-foreground" : ""}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <RequestDetailModal request={selectedRequest} open={!!selectedRequest} onClose={() => setSelectedRequest(null)} />
    </>
  )
}

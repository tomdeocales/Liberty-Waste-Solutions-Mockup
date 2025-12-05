// Hyper-realistic dummy data for the waste management platform

export interface TruckData {
  id: string
  driver: string
  capacity: string
  status: "Active" | "En Route" | "Idle" | "Maintenance"
  load: number
  shiftHoursRemaining: string
  certifications: string[]
  lastBreak: string
  rating: number
  fuelLevel: number
  currentLocation: string
  recentIssues?: string
}

export interface StopData {
  id: string
  name: string
  address: string
  containerSize: string
  eta: string
  x: number
  y: number
  notes?: string
  distanceFromPrev: string
  travelTime: string
  unloadTime: string
  trafficNotes?: string
  environmentalNotes?: string
  skipReason?: string
  status: "pending" | "in-progress" | "completed" | "skipped"
  contactPerson?: string
  phone?: string
  serviceWindow?: string
  containerFillLevel?: number
  priority: "low" | "medium" | "high" | "critical"
}

export interface CustomerData {
  id: string
  name: string
  type: string
  containerSize: string
  margin: number
  pricePerService: number
  priority: "Low" | "Medium" | "High"
  avgHaulDistance: number
  costPerService: number
  avgFillLevel: number
  avgTimeOnSite: string
  preferredWindow: string
  contactPerson: string
  contactPhone: string
  issueHistory: string[]
  category: "Commercial" | "Industrial" | "Residential" | "Municipal"
  alert?: string
}

export interface ServiceRequestData {
  id: string
  customer: string
  address: string
  type: string
  priority: "Low" | "Medium" | "High" | "Critical"
  submitted: string
  status: "New" | "Assigned" | "In Progress" | "Completed"
  containerSize: string
  notes: string
  requiredByTime: string
  contactPerson: string
  contactPhone: string
  gpsAccuracy: string
  attachments: string[]
  priorityReason?: string
}

export interface AlertData {
  id: string
  type: "inefficient-loop" | "over-serviced" | "idle-container" | "high-wait" | "traffic" | "maintenance"
  title: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  timeDetected: string
  customerName?: string
  impactSummary: string
  recommendedActions: string[]
  relatedAlerts?: string[]
  isResolved: boolean
}

export const trucksData: TruckData[] = [
  {
    id: "201",
    driver: "Mike Johnson",
    capacity: "12 tons",
    status: "Active",
    load: 65,
    shiftHoursRemaining: "4h 20m",
    certifications: ["Hazmat Certified", "Heavy Load"],
    lastBreak: "10:15 AM",
    rating: 4.8,
    fuelLevel: 72,
    currentLocation: "Industrial District",
    recentIssues: undefined,
  },
  {
    id: "334",
    driver: "Sarah Lewis",
    capacity: "10 tons",
    status: "En Route",
    load: 80,
    shiftHoursRemaining: "2h 45m",
    certifications: ["Standard"],
    lastBreak: "9:30 AM",
    rating: 4.6,
    fuelLevel: 58,
    currentLocation: "Downtown Area",
    recentIssues: "Late arrival yesterday",
  },
  {
    id: "182",
    driver: "Alex Bruno",
    capacity: "14 tons",
    status: "Idle",
    load: 0,
    shiftHoursRemaining: "6h 00m",
    certifications: ["Hazmat Certified", "Heavy Load", "Compactor"],
    lastBreak: "Just started",
    rating: 4.9,
    fuelLevel: 95,
    currentLocation: "Depot",
    recentIssues: undefined,
  },
  {
    id: "447",
    driver: "John Matthews",
    capacity: "12 tons",
    status: "Active",
    load: 45,
    shiftHoursRemaining: "3h 15m",
    certifications: ["Standard", "Recycling"],
    lastBreak: "11:00 AM",
    rating: 4.5,
    fuelLevel: 64,
    currentLocation: "Commercial Zone",
    recentIssues: undefined,
  },
  {
    id: "556",
    driver: "Maria Garcia",
    capacity: "10 tons",
    status: "Maintenance",
    load: 0,
    shiftHoursRemaining: "N/A",
    certifications: ["Standard"],
    lastBreak: "N/A",
    rating: 4.7,
    fuelLevel: 30,
    currentLocation: "Maintenance Bay",
    recentIssues: "Scheduled maintenance",
  },
]

export const stopsData: StopData[] = [
  {
    id: "1",
    name: "Metro Build Co.",
    address: "1234 Industrial Ave",
    containerSize: "30yd",
    eta: "8:30 AM",
    x: 25,
    y: 30,
    notes: "Construction debris — Priority",
    distanceFromPrev: "4.2 mi",
    travelTime: "12 min",
    unloadTime: "8 min expected",
    trafficNotes: "Light traffic expected",
    environmentalNotes: undefined,
    status: "completed",
    contactPerson: "Tom Wilson",
    phone: "(555) 123-4567",
    serviceWindow: "7:00 AM - 12:00 PM",
    containerFillLevel: 92,
    priority: "high",
  },
  {
    id: "2",
    name: "Summit Apartments",
    address: "567 Summit Dr",
    containerSize: "20yd",
    eta: "9:15 AM",
    x: 40,
    y: 45,
    notes: "Overflow issue reported",
    distanceFromPrev: "2.3 mi",
    travelTime: "8 min",
    unloadTime: "6 min expected",
    trafficNotes: "Heavy traffic expected, +8 min delay",
    environmentalNotes: "Steep incline driveway, approach with caution",
    status: "in-progress",
    contactPerson: "Lisa Chen",
    phone: "(555) 234-5678",
    serviceWindow: "8:00 AM - 2:00 PM",
    containerFillLevel: 85,
    priority: "medium",
  },
  {
    id: "3",
    name: "Liberty Hardware Supply",
    address: "890 Commerce St",
    containerSize: "10yd",
    eta: "10:00 AM",
    x: 55,
    y: 25,
    notes: undefined,
    distanceFromPrev: "3.1 mi",
    travelTime: "10 min",
    unloadTime: "4 min expected",
    trafficNotes: undefined,
    environmentalNotes: "Narrow alley access",
    status: "pending",
    contactPerson: "Bob Martinez",
    phone: "(555) 345-6789",
    serviceWindow: "9:00 AM - 5:00 PM",
    containerFillLevel: 68,
    priority: "low",
  },
  {
    id: "4",
    name: "GreenWorks Landscaping",
    address: "234 Garden Way",
    containerSize: "40yd",
    eta: "10:45 AM",
    x: 70,
    y: 55,
    notes: "Heavy load expected",
    distanceFromPrev: "2.8 mi",
    travelTime: "9 min",
    unloadTime: "12 min expected",
    trafficNotes: undefined,
    environmentalNotes: "Muddy conditions after rain",
    status: "pending",
    contactPerson: "Dave Green",
    phone: "(555) 456-7890",
    serviceWindow: "Any time",
    containerFillLevel: 95,
    priority: "high",
  },
  {
    id: "5",
    name: "East River Mall",
    address: "111 Mall Blvd",
    containerSize: "20yd",
    eta: "11:30 AM",
    x: 85,
    y: 40,
    notes: "On-demand: container swap",
    distanceFromPrev: "3.5 mi",
    travelTime: "11 min",
    unloadTime: "15 min expected",
    trafficNotes: "Mall traffic peaks at noon",
    environmentalNotes: "Loading dock C only",
    status: "pending",
    contactPerson: "Susan Park",
    phone: "(555) 567-8901",
    serviceWindow: "Before 11:00 AM preferred",
    containerFillLevel: 78,
    priority: "medium",
  },
]

// Route assignments for each truck
export const truckRoutes: Record<string, StopData[]> = {
  "201": [
    // Truck 201 - Downtown/Commercial route
    { ...stopsData[0], x: 25, y: 30, status: "completed" },
    { ...stopsData[1], x: 35, y: 42, status: "in-progress" },
    { ...stopsData[2], x: 45, y: 28, status: "pending" },
    { ...stopsData[4], x: 52, y: 38, status: "pending" },
  ],
  "334": [
    // Truck 334 - Industrial/East route
    { ...stopsData[3], id: "6", name: "Tech Park Campus", x: 70, y: 20, status: "completed" },
    { ...stopsData[0], id: "7", name: "Riverside Medical", x: 78, y: 32, status: "in-progress" },
    { ...stopsData[2], id: "8", name: "Factory District", x: 85, y: 45, status: "pending" },
    { ...stopsData[1], id: "9", name: "Warehouse Row", x: 75, y: 58, status: "pending" },
  ],
  "182": [
    // Truck 182 - Residential/North route  
    { ...stopsData[1], id: "10", name: "Northside Apts", x: 20, y: 15, status: "pending" },
    { ...stopsData[4], id: "11", name: "Hillview Condos", x: 32, y: 22, status: "pending" },
    { ...stopsData[2], id: "12", name: "Maple Street", x: 42, y: 18, status: "pending" },
    { ...stopsData[3], id: "13", name: "Oak Ridge", x: 55, y: 12, status: "pending" },
    { ...stopsData[0], id: "14", name: "Pine Valley", x: 68, y: 20, status: "pending" },
  ],
  "447": [
    // Truck 447 - South/Residential route
    { ...stopsData[4], id: "15", name: "Sunset Plaza", x: 18, y: 65, status: "completed" },
    { ...stopsData[1], id: "16", name: "Garden Homes", x: 28, y: 72, status: "completed" },
    { ...stopsData[3], id: "17", name: "Lakeside Village", x: 40, y: 68, status: "in-progress" },
    { ...stopsData[2], id: "18", name: "Meadow Park", x: 52, y: 75, status: "pending" },
    { ...stopsData[0], id: "19", name: "River Bend", x: 65, y: 70, status: "pending" },
  ],
}

export const customersData: CustomerData[] = [
  {
    id: "1",
    name: "Metro Build Co.",
    type: "Construction debris",
    containerSize: "30yd",
    margin: 32,
    pricePerService: 245,
    priority: "High",
    avgHaulDistance: 8.2,
    costPerService: 180,
    avgFillLevel: 78,
    avgTimeOnSite: "12 min",
    preferredWindow: "Before 11:00 AM",
    contactPerson: "Tom Wilson",
    contactPhone: "(555) 123-4567",
    issueHistory: ["Late pickup on 11/15", "Container damage reported 10/22"],
    category: "Commercial",
    alert: undefined,
  },
  {
    id: "2",
    name: "Summit Apartments",
    type: "Residential",
    containerSize: "20yd",
    margin: 28,
    pricePerService: 180,
    priority: "Medium",
    avgHaulDistance: 6.5,
    costPerService: 130,
    avgFillLevel: 65,
    avgTimeOnSite: "8 min",
    preferredWindow: "Morning only",
    contactPerson: "Lisa Chen",
    contactPhone: "(555) 234-5678",
    issueHistory: [],
    category: "Residential",
    alert: "Overflow issue reported",
  },
  {
    id: "3",
    name: "Liberty Hardware Supply",
    type: "Commercial",
    containerSize: "10yd",
    margin: 45,
    pricePerService: 120,
    priority: "Low",
    avgHaulDistance: 4.8,
    costPerService: 66,
    avgFillLevel: 55,
    avgTimeOnSite: "6 min",
    preferredWindow: "Any time",
    contactPerson: "Bob Martinez",
    contactPhone: "(555) 345-6789",
    issueHistory: [],
    category: "Commercial",
    alert: undefined,
  },
  {
    id: "4",
    name: "GreenWorks Landscaping",
    type: "Green waste",
    containerSize: "40yd",
    margin: 22,
    pricePerService: 320,
    priority: "Medium",
    avgHaulDistance: 12.1,
    costPerService: 250,
    avgFillLevel: 88,
    avgTimeOnSite: "15 min",
    preferredWindow: "Afternoon",
    contactPerson: "Dave Green",
    contactPhone: "(555) 456-7890",
    issueHistory: ["Heavy load complaint 11/01"],
    category: "Commercial",
    alert: undefined,
  },
  {
    id: "5",
    name: "East River Mall",
    type: "Commercial",
    containerSize: "20yd",
    margin: 38,
    pricePerService: 195,
    priority: "High",
    avgHaulDistance: 7.3,
    costPerService: 121,
    avgFillLevel: 72,
    avgTimeOnSite: "10 min",
    preferredWindow: "Before 10:00 AM",
    contactPerson: "Susan Park",
    contactPhone: "(555) 567-8901",
    issueHistory: [],
    category: "Commercial",
    alert: undefined,
  },
]

export const serviceRequestsData: ServiceRequestData[] = [
  {
    id: "SR-001",
    customer: "Metro Build Co.",
    address: "1234 Industrial Ave",
    type: "Extra Pickup",
    priority: "High",
    submitted: "Today, 7:30 AM",
    status: "New",
    containerSize: "30yd",
    notes: "Construction project wrapping up, need immediate pickup",
    requiredByTime: "Before 2:00 PM today",
    contactPerson: "Tom Wilson",
    contactPhone: "(555) 123-4567",
    gpsAccuracy: "High (±3m)",
    attachments: ["overflow-photo.jpg"],
    priorityReason: "Construction debris overflow",
  },
  {
    id: "SR-002",
    customer: "Summit Apartments",
    address: "567 Summit Dr",
    type: "Container Swap",
    priority: "Medium",
    submitted: "Yesterday, 4:15 PM",
    status: "Assigned",
    containerSize: "20yd",
    notes: "Current container has damage on side panel",
    requiredByTime: "Within 48 hours",
    contactPerson: "Lisa Chen",
    contactPhone: "(555) 234-5678",
    gpsAccuracy: "Medium (±10m)",
    attachments: ["damage-report.pdf", "container-photo.jpg"],
    priorityReason: undefined,
  },
  {
    id: "SR-003",
    customer: "Riverside Medical",
    address: "789 Health Way",
    type: "New Service",
    priority: "Critical",
    submitted: "Today, 6:00 AM",
    status: "New",
    containerSize: "15yd",
    notes: "Medical waste disposal — requires certified handler",
    requiredByTime: "ASAP",
    contactPerson: "Dr. Sarah Kim",
    contactPhone: "(555) 678-9012",
    gpsAccuracy: "High (±3m)",
    attachments: ["waste-manifest.pdf"],
    priorityReason: "Medical waste compliance deadline",
  },
]

export const alertsData: AlertData[] = [
  {
    id: "ALT-001",
    type: "inefficient-loop",
    title: "Inefficient loop detected",
    description: "Route 201 has a 4.2mi backtrack on Elm St corridor",
    severity: "high",
    timeDetected: "8:45 AM",
    customerName: undefined,
    impactSummary: "Potential 12 min delay and $8 extra fuel cost",
    recommendedActions: [
      "Re-sequence stops 3 and 4",
      "Use alternate Oak St route",
      "Consider splitting route at midpoint",
    ],
    relatedAlerts: undefined,
    isResolved: false,
  },
  {
    id: "ALT-002",
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Summit Apartments serviced 3x this week vs 1x scheduled",
    severity: "medium",
    timeDetected: "Yesterday",
    customerName: "Summit Apartments",
    impactSummary: "Additional $540 in unplanned service costs",
    recommendedActions: [
      "Review service agreement",
      "Contact customer about overflow issues",
      "Consider container size upgrade",
    ],
    relatedAlerts: ["ALT-005"],
    isResolved: false,
  },
  {
    id: "ALT-003",
    type: "idle-container",
    title: "Idle container alert",
    description: "Container CNT-7834 at Riverside Medical unused for 14 days",
    severity: "low",
    timeDetected: "2 days ago",
    customerName: undefined,
    impactSummary: "Container could be reallocated to high-demand customer",
    recommendedActions: ["Contact customer about service needs", "Consider temporary removal", "Review billing"],
    relatedAlerts: undefined,
    isResolved: false,
  },
  {
    id: "ALT-004",
    type: "high-wait",
    title: "High wait time detected",
    description: "Tech Park Campus averaging 25min wait vs 10min target",
    severity: "medium",
    timeDetected: "This morning",
    customerName: undefined,
    impactSummary: "Driver productivity reduced by 15% on this route",
    recommendedActions: [
      "Coordinate arrival with site manager",
      "Request dedicated loading area",
      "Adjust service window",
    ],
    relatedAlerts: undefined,
    isResolved: false,
  },
  {
    id: "ALT-005",
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Metro Build Co. requested 5 extra pickups this month",
    severity: "low",
    timeDetected: "This week",
    customerName: "Metro Build Co.",
    impactSummary: "Revenue opportunity — consider premium service tier",
    recommendedActions: ["Propose upgraded service plan", "Review container sizing", "Schedule account review meeting"],
    relatedAlerts: undefined,
    isResolved: false,
  },
]

// AI simulation results
export interface OptimizationResult {
  improved: boolean
  originalDistance: number
  newDistance: number
  originalDuration: string
  newDuration: string
  originalFuel: number
  newFuel: number
  savingsPercent: number
  changes: string[]
  reasoning: string
}

export function simulateOptimization(): OptimizationResult {
  const improved = Math.random() > 0.2 // 80% chance of improvement
  const savingsPercent = improved ? Math.floor(Math.random() * 15) + 5 : 0

  return {
    improved,
    originalDistance: 42,
    newDistance: improved ? Math.round(42 * (1 - savingsPercent / 100)) : 42,
    originalDuration: "3.5 hrs",
    newDuration: improved ? `${(3.5 * (1 - savingsPercent / 100)).toFixed(1)} hrs` : "3.5 hrs",
    originalFuel: 48,
    newFuel: improved ? Math.round(48 * (1 - savingsPercent / 100)) : 48,
    savingsPercent,
    changes: improved
      ? ["Reordered stops 2 and 3 for better flow", "Avoided Elm St construction zone", "Optimized loading sequence"]
      : [],
    reasoning: improved
      ? "Traffic analysis suggests earlier arrival at Summit Apartments will avoid school zone delays. Container fill levels indicate GreenWorks should be prioritized."
      : "Current route is already optimal given traffic conditions and container priorities.",
  }
}

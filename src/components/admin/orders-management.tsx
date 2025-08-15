"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  Eye,
  Calendar,
  User,
  MapPin,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  shippingInfo: ShippingInfo;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: Date;
}

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  processing: {
    label: "Processing",
    icon: Package,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  shipped: {
    label: "Shipped",
    icon: Truck,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
};

// Dummy data for demonstration
const dummyOrders: Order[] = [
  {
    id: "ORD-001",
    items: [
      { id: "1", name: "Omega-3 Fish Oil", price: 29.99, category: "Vitamins" },
      { id: "2", name: "Vitamin D3", price: 19.99, category: "Vitamins" },
    ],
    total: 49.98,
    shippingInfo: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@email.com",
      phone: "(555) 123-4567",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    status: "pending",
    createdAt: new Date("2024-01-15T10:30:00"),
  },
  {
    id: "ORD-002",
    items: [
      { id: "3", name: "Protein Powder", price: 45.99, category: "Protein" },
    ],
    total: 45.99,
    shippingInfo: {
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@email.com",
      phone: "(555) 987-6543",
      address: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "United States",
    },
    status: "processing",
    createdAt: new Date("2024-01-14T15:45:00"),
  },
  {
    id: "ORD-003",
    items: [
      {
        id: "4",
        name: "Creatine Monohydrate",
        price: 25.99,
        category: "Supplements",
      },
      { id: "5", name: "BCAA Powder", price: 35.99, category: "Supplements" },
    ],
    total: 61.98,
    shippingInfo: {
      firstName: "Mike",
      lastName: "Johnson",
      email: "mike.johnson@email.com",
      phone: "(555) 456-7890",
      address: "789 Pine St",
      city: "Chicago",
      state: "IL",
      zipCode: "60601",
      country: "United States",
    },
    status: "shipped",
    createdAt: new Date("2024-01-13T09:15:00"),
  },
  {
    id: "ORD-004",
    items: [
      { id: "6", name: "Multivitamin", price: 22.99, category: "Vitamins" },
    ],
    total: 22.99,
    shippingInfo: {
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah.wilson@email.com",
      phone: "(555) 789-0123",
      address: "321 Elm St",
      city: "Houston",
      state: "TX",
      zipCode: "77001",
      country: "United States",
    },
    status: "delivered",
    createdAt: new Date("2024-01-12T14:20:00"),
  },
  {
    id: "ORD-005",
    items: [
      { id: "7", name: "Whey Protein", price: 39.99, category: "Protein" },
      { id: "8", name: "Pre-Workout", price: 28.99, category: "Supplements" },
    ],
    total: 68.98,
    shippingInfo: {
      firstName: "David",
      lastName: "Brown",
      email: "david.brown@email.com",
      phone: "(555) 321-6547",
      address: "654 Maple Dr",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85001",
      country: "United States",
    },
    status: "pending",
    createdAt: new Date("2024-01-11T11:00:00"),
  },
  {
    id: "ORD-006",
    items: [
      { id: "9", name: "Zinc Supplement", price: 15.99, category: "Minerals" },
      { id: "10", name: "Magnesium", price: 18.99, category: "Minerals" },
      { id: "11", name: "Iron Tablets", price: 12.99, category: "Minerals" },
    ],
    total: 47.97,
    shippingInfo: {
      firstName: "Emily",
      lastName: "Davis",
      email: "emily.davis@email.com",
      phone: "(555) 147-2589",
      address: "987 Cedar Ln",
      city: "Miami",
      state: "FL",
      zipCode: "33101",
      country: "United States",
    },
    status: "processing",
    createdAt: new Date("2024-01-10T16:30:00"),
  },
  {
    id: "ORD-007",
    items: [
      { id: "12", name: "Casein Protein", price: 42.99, category: "Protein" },
      { id: "13", name: "Amino Acids", price: 31.99, category: "Supplements" },
    ],
    total: 74.98,
    shippingInfo: {
      firstName: "Robert",
      lastName: "Taylor",
      email: "robert.taylor@email.com",
      phone: "(555) 963-8521",
      address: "147 Birch Rd",
      city: "Seattle",
      state: "WA",
      zipCode: "98101",
      country: "United States",
    },
    status: "shipped",
    createdAt: new Date("2024-01-09T13:45:00"),
  },
  {
    id: "ORD-008",
    items: [
      { id: "14", name: "Vitamin C", price: 16.99, category: "Vitamins" },
      { id: "15", name: "B-Complex", price: 24.99, category: "Vitamins" },
      { id: "16", name: "Vitamin E", price: 19.99, category: "Vitamins" },
    ],
    total: 61.97,
    shippingInfo: {
      firstName: "Lisa",
      lastName: "Anderson",
      email: "lisa.anderson@email.com",
      phone: "(555) 852-9631",
      address: "258 Spruce Ave",
      city: "Denver",
      state: "CO",
      zipCode: "80201",
      country: "United States",
    },
    status: "delivered",
    createdAt: new Date("2024-01-08T10:15:00"),
  },
  {
    id: "ORD-009",
    items: [
      { id: "17", name: "Mass Gainer", price: 55.99, category: "Protein" },
      { id: "18", name: "Glutamine", price: 29.99, category: "Supplements" },
      { id: "19", name: "Creatine HCL", price: 34.99, category: "Supplements" },
    ],
    total: 120.97,
    shippingInfo: {
      firstName: "Michael",
      lastName: "Garcia",
      email: "michael.garcia@email.com",
      phone: "(555) 741-8523",
      address: "369 Willow St",
      city: "Austin",
      state: "TX",
      zipCode: "73301",
      country: "United States",
    },
    status: "pending",
    createdAt: new Date("2024-01-07T14:20:00"),
  },
  {
    id: "ORD-010",
    items: [
      {
        id: "20",
        name: "Joint Support",
        price: 38.99,
        category: "Supplements",
      },
      { id: "21", name: "Fish Oil", price: 26.99, category: "Omega-3" },
    ],
    total: 65.98,
    shippingInfo: {
      firstName: "Jennifer",
      lastName: "Martinez",
      email: "jennifer.martinez@email.com",
      phone: "(555) 369-2581",
      address: "741 Oak Dr",
      city: "Portland",
      state: "OR",
      zipCode: "97201",
      country: "United States",
    },
    status: "processing",
    createdAt: new Date("2024-01-06T11:30:00"),
  },
  {
    id: "ORD-011",
    items: [
      { id: "22", name: "Whey Isolate", price: 49.99, category: "Protein" },
      { id: "23", name: "Pea Protein", price: 32.99, category: "Protein" },
      { id: "24", name: "Hemp Protein", price: 28.99, category: "Protein" },
    ],
    total: 111.97,
    shippingInfo: {
      firstName: "Christopher",
      lastName: "Robinson",
      email: "christopher.robinson@email.com",
      phone: "(555) 258-1473",
      address: "852 Pine Ln",
      city: "Nashville",
      state: "TN",
      zipCode: "37201",
      country: "United States",
    },
    status: "shipped",
    createdAt: new Date("2024-01-05T09:45:00"),
  },
  {
    id: "ORD-012",
    items: [
      {
        id: "25",
        name: "Probiotics",
        price: 33.99,
        category: "Digestive Health",
      },
      {
        id: "26",
        name: "Fiber Supplement",
        price: 21.99,
        category: "Digestive Health",
      },
    ],
    total: 55.98,
    shippingInfo: {
      firstName: "Amanda",
      lastName: "Clark",
      email: "amanda.clark@email.com",
      phone: "(555) 147-3692",
      address: "963 Elm Rd",
      city: "Las Vegas",
      state: "NV",
      zipCode: "89101",
      country: "United States",
    },
    status: "delivered",
    createdAt: new Date("2024-01-04T15:10:00"),
  },
  {
    id: "ORD-013",
    items: [
      { id: "27", name: "Energy Drink Mix", price: 27.99, category: "Energy" },
      { id: "28", name: "Caffeine Pills", price: 18.99, category: "Energy" },
      { id: "29", name: "Green Tea Extract", price: 22.99, category: "Energy" },
    ],
    total: 69.97,
    shippingInfo: {
      firstName: "Daniel",
      lastName: "Lewis",
      email: "daniel.lewis@email.com",
      phone: "(555) 963-1472",
      address: "147 Maple Ave",
      city: "San Diego",
      state: "CA",
      zipCode: "92101",
      country: "United States",
    },
    status: "pending",
    createdAt: new Date("2024-01-03T12:00:00"),
  },
  {
    id: "ORD-014",
    items: [
      { id: "30", name: "Collagen Peptides", price: 41.99, category: "Beauty" },
      { id: "31", name: "Biotin", price: 19.99, category: "Beauty" },
      { id: "32", name: "Hyaluronic Acid", price: 25.99, category: "Beauty" },
    ],
    total: 87.97,
    shippingInfo: {
      firstName: "Jessica",
      lastName: "Walker",
      email: "jessica.walker@email.com",
      phone: "(555) 258-9631",
      address: "258 Cedar St",
      city: "Philadelphia",
      state: "PA",
      zipCode: "19101",
      country: "United States",
    },
    status: "processing",
    createdAt: new Date("2024-01-02T17:25:00"),
  },
  {
    id: "ORD-015",
    items: [
      {
        id: "33",
        name: "Testosterone Booster",
        price: 67.99,
        category: "Hormone Support",
      },
      { id: "34", name: "DHEA", price: 43.99, category: "Hormone Support" },
    ],
    total: 111.98,
    shippingInfo: {
      firstName: "Kevin",
      lastName: "Hall",
      email: "kevin.hall@email.com",
      phone: "(555) 741-9632",
      address: "369 Birch Ave",
      city: "Detroit",
      state: "MI",
      zipCode: "48201",
      country: "United States",
    },
    status: "shipped",
    createdAt: new Date("2024-01-01T08:30:00"),
  },
  {
    id: "ORD-016",
    items: [
      { id: "35", name: "Sleep Aid", price: 29.99, category: "Sleep Support" },
      { id: "36", name: "Melatonin", price: 16.99, category: "Sleep Support" },
      {
        id: "37",
        name: "Valerian Root",
        price: 23.99,
        category: "Sleep Support",
      },
    ],
    total: 70.97,
    shippingInfo: {
      firstName: "Nicole",
      lastName: "Young",
      email: "nicole.young@email.com",
      phone: "(555) 369-7412",
      address: "741 Willow Dr",
      city: "Minneapolis",
      state: "MN",
      zipCode: "55401",
      country: "United States",
    },
    status: "delivered",
    createdAt: new Date("2023-12-31T20:15:00"),
  },
  {
    id: "ORD-017",
    items: [
      {
        id: "38",
        name: "Keto Electrolytes",
        price: 31.99,
        category: "Keto Support",
      },
      { id: "39", name: "MCT Oil", price: 37.99, category: "Keto Support" },
      {
        id: "40",
        name: "Exogenous Ketones",
        price: 44.99,
        category: "Keto Support",
      },
    ],
    total: 114.97,
    shippingInfo: {
      firstName: "Steven",
      lastName: "Allen",
      email: "steven.allen@email.com",
      phone: "(555) 147-2583",
      address: "852 Spruce Ln",
      city: "Kansas City",
      state: "MO",
      zipCode: "64101",
      country: "United States",
    },
    status: "pending",
    createdAt: new Date("2023-12-30T13:45:00"),
  },
  {
    id: "ORD-018",
    items: [
      { id: "41", name: "Vegan Protein", price: 39.99, category: "Protein" },
      {
        id: "42",
        name: "Plant-Based BCAA",
        price: 33.99,
        category: "Supplements",
      },
    ],
    total: 73.98,
    shippingInfo: {
      firstName: "Rachel",
      lastName: "King",
      email: "rachel.king@email.com",
      phone: "(555) 963-2581",
      address: "147 Oak Rd",
      city: "Cleveland",
      state: "OH",
      zipCode: "44101",
      country: "United States",
    },
    status: "processing",
    createdAt: new Date("2023-12-29T16:20:00"),
  },
  {
    id: "ORD-019",
    items: [
      {
        id: "43",
        name: "Prebiotics",
        price: 28.99,
        category: "Digestive Health",
      },
      {
        id: "44",
        name: "Digestive Enzymes",
        price: 35.99,
        category: "Digestive Health",
      },
      {
        id: "45",
        name: "Gut Health Blend",
        price: 42.99,
        category: "Digestive Health",
      },
    ],
    total: 107.97,
    shippingInfo: {
      firstName: "Thomas",
      lastName: "Wright",
      email: "thomas.wright@email.com",
      phone: "(555) 258-7413",
      address: "369 Pine Ave",
      city: "Indianapolis",
      state: "IN",
      zipCode: "46201",
      country: "United States",
    },
    status: "shipped",
    createdAt: new Date("2023-12-28T10:30:00"),
  },
  {
    id: "ORD-020",
    items: [
      {
        id: "46",
        name: "Brain Booster",
        price: 51.99,
        category: "Cognitive Support",
      },
      {
        id: "47",
        name: "Focus Formula",
        price: 38.99,
        category: "Cognitive Support",
      },
    ],
    total: 90.98,
    shippingInfo: {
      firstName: "Michelle",
      lastName: "Lopez",
      email: "michelle.lopez@email.com",
      phone: "(555) 741-3692",
      address: "741 Cedar Rd",
      city: "Columbus",
      state: "OH",
      zipCode: "43201",
      country: "United States",
    },
    status: "delivered",
    createdAt: new Date("2023-12-27T14:15:00"),
  },
];

export function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Order["status"] | "all">(
    "all"
  );
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  useEffect(() => {
    // Load orders from localStorage or use dummy data
    const loadOrders = () => {
      try {
        const storedOrders = localStorage.getItem("orders");
        if (storedOrders) {
          const parsedOrders = JSON.parse(storedOrders).map((order: Order) => ({
            ...order,
            createdAt: new Date(order.createdAt),
          }));
          setOrders(
            parsedOrders.sort(
              (a: Order, b: Order) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            )
          );
        } else {
          // Use dummy data if no stored orders
          setOrders(dummyOrders);
        }
      } catch (error) {
        console.error("Error loading orders:", error);
        setOrders(dummyOrders);
      }
    };

    loadOrders();
  }, []);

  // Filter and search orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Search by order ID, product name, or customer name
      const searchMatch =
        searchQuery === "" ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        `${order.shippingInfo.firstName} ${order.shippingInfo.lastName}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      // Status filter
      const statusMatch =
        statusFilter === "all" || order.status === statusFilter;

      // Date range filter
      let dateMatch = true;
      if (dateRange.start || dateRange.end) {
        const orderDate = new Date(order.createdAt);
        if (dateRange.start) {
          const startDate = new Date(dateRange.start);
          dateMatch = dateMatch && orderDate >= startDate;
        }
        if (dateRange.end) {
          const endDate = new Date(dateRange.end);
          endDate.setHours(23, 59, 59); // End of day
          dateMatch = dateMatch && orderDate <= endDate;
        }
      }

      return searchMatch && statusMatch && dateMatch;
    });
  }, [orders, searchQuery, statusFilter, dateRange]);

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Reset to page 1 when search query or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, dateRange.start, dateRange.end]);

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setDateRange({ start: "", end: "" });
    setCurrentPage(1);
  };

  const getStatusIcon = (status: Order["status"]) => {
    const config = statusConfig[status];
    const Icon = config.icon;
    return <Icon className={`h-4 w-4 ${config.color}`} />;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const calculateTotal = (items: OrderItem[]) => {
    return items.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Orders Management
            </h2>
            <p className="text-gray-600">
              Manage and track all customer orders
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              className="flex items-center space-x-2"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>

            <Button
              variant="outline"
              onClick={clearFilters}
              className="flex items-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Clear</span>
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order ID, product name, or customer name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
            />
          </div>
        </div>

        {/* Filters */}
        {isFiltersOpen && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as Order["status"] | "all")
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange((prev) => ({ ...prev, start: e.target.value }))
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange((prev) => ({ ...prev, end: e.target.value }))
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing {startIndex + 1}-
            {Math.min(startIndex + itemsPerPage, filteredOrders.length)} of{" "}
            <span className="font-medium">{filteredOrders.length}</span> orders
          </p>

          {filteredOrders.length === 0 && (
            <p className="text-sm text-gray-500">
              No orders match your current filters
            </p>
          )}
        </div>
      </div>

      {/* Orders Table */}
      {filteredOrders.length > 0 ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Products
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {order.id}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {order.shippingInfo.firstName}{" "}
                        {order.shippingInfo.lastName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.shippingInfo.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {order.items.length} item
                        {order.items.length !== 1 ? "s" : ""}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.items
                          .slice(0, 2)
                          .map((item) => item.name)
                          .join(", ")}
                        {order.items.length > 2 && "..."}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        ${order.total.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          statusConfig[order.status].bgColor
                        } ${statusConfig[order.status].color}`}
                      >
                        {getStatusIcon(order.status)}
                        <span className="ml-1">
                          {statusConfig[order.status].label}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link href={`/admin/orders/${order.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No orders found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search terms or filters to find what
              you&apos;re looking for.
            </p>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-white rounded-lg shadow px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  )
                )}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

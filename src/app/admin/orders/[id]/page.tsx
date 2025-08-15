"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  Calendar,
  DollarSign,
  Truck,
  CheckCircle,
  Clock,
  Eye,
  Edit,
} from "lucide-react";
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
    description: "Order received, waiting to be processed",
  },
  processing: {
    label: "Processing",
    icon: Package,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    description: "Order is being prepared for shipping",
  },
  shipped: {
    label: "Shipped",
    icon: Truck,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    description: "Order has been shipped and is in transit",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
    description: "Order has been successfully delivered",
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
];

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const loadOrder = () => {
      try {
        // First try to load from localStorage
        const storedOrders = localStorage.getItem("orders");
        if (storedOrders) {
          const parsedOrders = JSON.parse(storedOrders).map((order: Order) => ({
            ...order,
            createdAt: new Date(order.createdAt),
          }));
          const foundOrder = parsedOrders.find((o: Order) => o.id === orderId);
          if (foundOrder) {
            setOrder(foundOrder);
            setIsLoading(false);
            return;
          }
        }

        // If not found in localStorage, check dummy data
        const dummyOrder = dummyOrders.find((o) => o.id === orderId);
        if (dummyOrder) {
          setOrder(dummyOrder);
          setIsLoading(false);
          return;
        }

        // Order not found
        setIsLoading(false);
      } catch (error) {
        console.error("Error loading order:", error);
        setIsLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  const updateOrderStatus = async (newStatus: Order["status"]) => {
    if (!order) return;

    setIsUpdating(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const updatedOrder = { ...order, status: newStatus };
      setOrder(updatedOrder);

      // Update localStorage if the order exists there
      const storedOrders = localStorage.getItem("orders");
      if (storedOrders) {
        const parsedOrders = JSON.parse(storedOrders).map((o: Order) => ({
          ...o,
          createdAt: new Date(o.createdAt),
        }));
        const updatedOrders = parsedOrders.map((o: Order) =>
          o.id === orderId ? updatedOrder : o
        );
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const calculateSubtotal = (items: OrderItem[]) => {
    return items.reduce((sum, item) => sum + item.price, 0);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Order Not Found
          </h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Sorry, we couldn&apos;t find the order you&apos;re looking for. It
            may have been removed or the link might be incorrect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admin">
              <Button className="bg-green-600 hover:bg-green-700">
                Back to Admin Portal
              </Button>
            </Link>
            <Link href="/admin/orders">
              <Button variant="outline">View All Orders</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const statusConfigForOrder = statusConfig[order.status];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin/orders">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Orders
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Order #{order.id}
                </h1>
                <p className="text-sm text-gray-600">
                  {formatDate(order.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusConfigForOrder.bgColor} ${statusConfigForOrder.color}`}
              >
                <statusConfigForOrder.icon className="h-4 w-4 mr-2" />
                {statusConfigForOrder.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Order Summary
                </h2>
                <div className="flex items-center space-x-2">
                  <Edit className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    Status Management
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Order Status:</span>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(e.target.value as Order["status"])
                    }
                    disabled={isUpdating}
                    className="border border-gray-300 rounded-md px-3 py-1 focus:ring-2 focus:ring-green-500 focus:border-transparent text-black bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Order Date:</span>
                    <p className="font-medium">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Items:</span>
                    <p className="font-medium">{order.items.length}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">
                        ${calculateSubtotal(order.items).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping:</span>
                      <span className="font-medium text-green-600">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Total:</span>
                        <span className="text-green-600">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Order Items
              </h2>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-blue-100 rounded-md flex items-center justify-center">
                        <Package className="h-6 w-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center space-x-2 mb-4">
                <User className="h-5 w-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Customer Information
                </h2>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <p className="font-medium">
                    {order.shippingInfo.firstName} {order.shippingInfo.lastName}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Email:</span>
                  <p className="font-medium">{order.shippingInfo.email}</p>
                </div>
                <div>
                  <span className="text-gray-600">Phone:</span>
                  <p className="font-medium">{order.shippingInfo.phone}</p>
                </div>
                <div>
                  <span className="text-gray-600">Country:</span>
                  <p className="font-medium">{order.shippingInfo.country}</p>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-5 w-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Shipping Address
                </h2>
              </div>

              <div className="text-sm">
                <p className="font-medium text-gray-900">
                  {order.shippingInfo.address}
                </p>
                <p className="text-gray-600">
                  {order.shippingInfo.city}, {order.shippingInfo.state}{" "}
                  {order.shippingInfo.zipCode}
                </p>
                <p className="text-gray-600">{order.shippingInfo.country}</p>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Timeline
              </h2>
              <div className="space-y-4">
                {Object.entries(statusConfig).map(([status, config]) => {
                  const isActive = order.status === status;
                  const isCompleted =
                    ["pending", "processing", "shipped", "delivered"].indexOf(
                      order.status
                    ) >=
                    ["pending", "processing", "shipped", "delivered"].indexOf(
                      status
                    );

                  return (
                    <div key={status} className="flex items-start space-x-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCompleted ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            isActive ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          {config.label}
                        </p>
                        <p className="text-xs text-gray-400">
                          {config.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

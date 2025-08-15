"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/storefront/breadcrumb";
import { CheckCircle, Package, Mail, Home, ShoppingBag } from "lucide-react";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb
            items={[
              { label: "Checkout", href: "/checkout" },
              { label: "Success" },
            ]}
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          {/* Success Icon */}
          <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your order has been successfully placed and is being processed.
          </p>

          {/* Order ID */}
          {orderId && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 max-w-md mx-auto">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Order Confirmation
              </h2>
              <p className="text-sm text-gray-600 mb-2">Order Number:</p>
              <p className="text-lg font-mono text-green-600 bg-gray-50 px-3 py-2 rounded border">
                {orderId}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Please save this number for your records
              </p>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              What Happens Next?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Order Processing
                </h3>
                <p className="text-gray-600 text-sm">
                  We&apos;ll review your order and prepare it for shipping
                  within 1-2 business days.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Mail className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Confirmation Email
                </h3>
                <p className="text-gray-600 text-sm">
                  You&apos;ll receive a confirmation email with order details
                  and tracking information.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Fast Shipping
                </h3>
                <p className="text-gray-600 text-sm">
                  Your order will be shipped via our premium shipping service
                  with tracking updates.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-green-600 hover:bg-green-700 px-8 py-3">
                <ShoppingBag className="h-5 w-5 mr-2" />
                Continue Shopping
              </Button>
            </Link>

            <Link href="/">
              <Button variant="outline" className="px-8 py-3">
                <Home className="h-5 w-5 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">
              Have questions about your order?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <Link
                href="/contact"
                className="text-green-600 hover:text-green-700"
              >
                Contact Support
              </Link>
              <span className="text-gray-400 hidden sm:inline">•</span>
              <span className="text-gray-600">
                Email: support@vitalsupps.com
              </span>
              <span className="text-gray-400 hidden sm:inline">•</span>
              <span className="text-gray-600">Phone: (555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

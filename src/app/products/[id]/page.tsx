"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/storefront/breadcrumb";
import { products } from "@/data/products";
import { useCart } from "@/contexts/cart-context";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id as string;
  const { addToCart, isInCart } = useCart();

  const [selectedQuantity, setSelectedQuantity] = useState(1);

  // Find the product by ID
  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb
            items={[
              { label: "Products", href: "/products" },
              {
                label: product.category,
                href: `/products?category=${product.category}`,
              },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                <span className="text-8xl text-gray-400">💊</span>
              </div>
            </div>

            {/* Product Actions */}
            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1">
                <Heart className="h-4 w-4 mr-2" />
                Add to Wishlist
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category and Badges */}
            <div className="flex items-center space-x-3">
              <span className="text-sm text-green-600 font-medium uppercase tracking-wide">
                {product.category}
              </span>
              {product.isBestSeller && (
                <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  Best Seller
                </span>
              )}
              {!product.inStock && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.rating})</span>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-green-600">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Benefits
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Add to Cart Section */}
            <div className="border-t border-gray-200 pt-6">
              {product.inStock ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-700">
                      Quantity:
                    </label>
                    <select
                      value={selectedQuantity}
                      onChange={(e) =>
                        setSelectedQuantity(Number(e.target.value))
                      }
                      className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value={1}>1</option>
                    </select>
                  </div>

                  <Button
                    onClick={handleAddToCart}
                    disabled={isInCart(product.id)}
                    className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {isInCart(product.id) ? "Already in Cart" : "Add to Cart"}
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500 mb-4">
                    This product is currently out of stock
                  </p>
                  <Button variant="outline" className="w-full">
                    Notify When Available
                  </Button>
                </div>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">Quality Assured</p>
                </div>
                <div>
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Truck className="h-6 w-6 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">Fast Shipping</p>
                </div>
                <div>
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">24/7 Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import { ProductFilters } from "@/components/storefront/product-filters";
import { ProductGridCard } from "@/components/storefront/product-grid-card";
import { Breadcrumb } from "@/components/storefront/breadcrumb";
import { products } from "@/data/products";
import {
  filterProducts,
  sortProducts,
  getProductStats,
} from "@/lib/product-utils";

export default function ProductsPage() {
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("All Prices");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");

  // Filter and sort products using utility functions
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(
      products,
      selectedCategory,
      selectedPriceRange,
      searchQuery
    );
    return sortProducts(filtered, sortBy);
  }, [selectedCategory, selectedPriceRange, searchQuery, sortBy]);

  // Get product statistics
  const stats = useMemo(
    () => getProductStats(filteredAndSortedProducts),
    [filteredAndSortedProducts]
  );

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedPriceRange("All Prices");
    setSearchQuery("");
    setSortBy("name-asc");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: "Products" }]} />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete range of premium supplements and health
            products
          </p>
        </div>
      </div>

      {/* Filters */}
      <ProductFilters
        selectedCategory={selectedCategory}
        selectedPriceRange={selectedPriceRange}
        searchQuery={searchQuery}
        sortBy={sortBy}
        onCategoryChange={setSelectedCategory}
        onPriceRangeChange={setSelectedPriceRange}
        onSearchChange={setSearchQuery}
        onSortChange={setSortBy}
        onClearFilters={clearFilters}
      />

      {/* Results Summary */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium">
                  {filteredAndSortedProducts.length}
                </span>{" "}
                of <span className="font-medium">{products.length}</span>{" "}
                products
              </p>

              {filteredAndSortedProducts.length > 0 && (
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>• {stats.inStockProducts} in stock</span>
                  <span>• {stats.bestSellers} best sellers</span>
                  <span>• Avg. rating: {stats.averageRating}/5</span>
                </div>
              )}
            </div>

            {filteredAndSortedProducts.length === 0 && (
              <p className="text-sm text-gray-500">
                No products match your current filters
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedProducts.map((product) => (
              <ProductGridCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search terms to find what
              you&apos;re looking for.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Load More Button (if needed) */}
      {filteredAndSortedProducts.length > 0 &&
        filteredAndSortedProducts.length < products.length && (
          <div className="text-center pb-12">
            <button className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Load More Products
            </button>
          </div>
        )}
    </div>
  );
}

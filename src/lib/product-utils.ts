import { Product, priceRanges } from "@/data/products";

export function filterProducts(
  products: Product[],
  category: string,
  priceRange: string,
  searchQuery: string
): Product[] {
  return products.filter((product) => {
    // Category filter
    if (category !== "All" && product.category !== category) {
      return false;
    }

    // Price range filter
    const selectedPriceRange = priceRanges.find(
      (range) => range.label === priceRange
    );
    if (
      selectedPriceRange &&
      (product.price < selectedPriceRange.min ||
        product.price > selectedPriceRange.max)
    ) {
      return false;
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDescription = product.description
        .toLowerCase()
        .includes(query);
      const matchesTags = product.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );

      if (!matchesName && !matchesDescription && !matchesTags) {
        return false;
      }
    }

    return true;
  });
}

export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "best-sellers":
      return sorted.sort((a, b) => {
        if (a.isBestSeller && !b.isBestSeller) return -1;
        if (!a.isBestSeller && b.isBestSeller) return 1;
        return b.rating - a.rating;
      });
    default:
      return sorted;
  }
}

export function getProductStats(products: Product[]) {
  const totalProducts = products.length;
  const inStockProducts = products.filter((p) => p.inStock).length;
  const bestSellers = products.filter((p) => p.isBestSeller).length;
  const averagePrice =
    products.reduce((sum, p) => sum + p.price, 0) / totalProducts;
  const averageRating =
    products.reduce((sum, p) => sum + p.rating, 0) / totalProducts;

  return {
    totalProducts,
    inStockProducts,
    bestSellers,
    averagePrice: Math.round(averagePrice * 100) / 100,
    averageRating: Math.round(averageRating * 10) / 10,
  };
}

export function getCategoryStats(products: Product[]) {
  const categoryCounts: Record<string, number> = {};

  products.forEach((product) => {
    categoryCounts[product.category] =
      (categoryCounts[product.category] || 0) + 1;
  });

  return Object.entries(categoryCounts)
    .map(([category, count]) => ({
      category,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

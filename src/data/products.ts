export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  isBestSeller: boolean;
  inStock: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Multivitamin Complex",
    description:
      "Complete daily nutrition with essential vitamins and minerals for optimal health and energy. Supports immune function, bone health, and cellular energy production.",
    price: 29.99,
    rating: 4.8,
    image: "/product1.jpg",
    category: "Multivitamins",
    isBestSeller: true,
    inStock: true,
    tags: ["vitamins", "minerals", "immune", "energy"],
  },
  {
    id: "2",
    name: "Omega-3 Fish Oil",
    description:
      "High-quality fish oil supplement rich in EPA and DHA for heart and brain health. Supports cognitive function and cardiovascular wellness.",
    price: 24.99,
    rating: 4.7,
    image: "/product2.jpg",
    category: "Omega-3",
    isBestSeller: true,
    inStock: true,
    tags: ["omega-3", "heart", "brain", "fish-oil"],
  },
  {
    id: "3",
    name: "Vitamin D3 + K2",
    description:
      "Advanced formula combining Vitamin D3 with K2 for optimal calcium absorption and bone health. Essential for immune system support.",
    price: 19.99,
    rating: 4.9,
    image: "/product3.jpg",
    category: "Vitamins",
    isBestSeller: true,
    inStock: true,
    tags: ["vitamin-d", "vitamin-k", "bone", "immune"],
  },
  {
    id: "4",
    name: "Probiotic Blend",
    description:
      "Multi-strain probiotic formula supporting digestive health and immune function. Promotes gut microbiome balance.",
    price: 34.99,
    rating: 4.6,
    image: "/product4.jpg",
    category: "Probiotics",
    isBestSeller: true,
    inStock: false,
    tags: ["probiotics", "digestive", "gut", "immune"],
  },
  {
    id: "5",
    name: "Collagen Peptides",
    description:
      "Hydrolyzed collagen peptides for skin, hair, and joint health support. Promotes natural collagen production.",
    price: 39.99,
    rating: 4.8,
    image: "/product5.jpg",
    category: "Collagen",
    isBestSeller: true,
    inStock: true,
    tags: ["collagen", "skin", "hair", "joints"],
  },
  {
    id: "6",
    name: "Magnesium Citrate",
    description:
      "High-absorption magnesium supplement for muscle relaxation and sleep support. Essential for over 300 enzymatic reactions.",
    price: 16.99,
    rating: 4.7,
    image: "/product6.jpg",
    category: "Minerals",
    isBestSeller: true,
    inStock: true,
    tags: ["magnesium", "muscle", "sleep", "relaxation"],
  },
  {
    id: "7",
    name: "B-Complex Vitamins",
    description:
      "Complete B-vitamin complex for energy metabolism and nervous system support. Includes all 8 essential B vitamins.",
    price: 22.99,
    rating: 4.5,
    image: "/product7.jpg",
    category: "Vitamins",
    isBestSeller: false,
    inStock: true,
    tags: ["b-vitamins", "energy", "nervous-system", "metabolism"],
  },
  {
    id: "8",
    name: "Zinc Supplement",
    description:
      "High-potency zinc supplement for immune system support and wound healing. Essential for protein synthesis.",
    price: 14.99,
    rating: 4.4,
    image: "/product8.jpg",
    category: "Minerals",
    isBestSeller: false,
    inStock: true,
    tags: ["zinc", "immune", "wound-healing", "protein"],
  },
  {
    id: "9",
    name: "Creatine Monohydrate",
    description:
      "Pure creatine monohydrate for muscle strength and power. Supports ATP production during high-intensity exercise.",
    price: 18.99,
    rating: 4.6,
    image: "/product9.jpg",
    category: "Sports Nutrition",
    isBestSeller: false,
    inStock: true,
    tags: ["creatine", "muscle", "strength", "exercise"],
  },
  {
    id: "10",
    name: "Whey Protein Isolate",
    description:
      "High-quality whey protein isolate for muscle building and recovery. Low in lactose and carbohydrates.",
    price: 44.99,
    rating: 4.7,
    image: "/product10.jpg",
    category: "Sports Nutrition",
    isBestSeller: false,
    inStock: true,
    tags: ["protein", "muscle", "recovery", "whey"],
  },
  {
    id: "11",
    name: "Ashwagandha Root",
    description:
      "Traditional adaptogenic herb for stress management and energy support. Promotes natural stress response.",
    price: 26.99,
    rating: 4.3,
    image: "/product11.jpg",
    category: "Herbs",
    isBestSeller: false,
    inStock: true,
    tags: ["ashwagandha", "stress", "energy", "adaptogen"],
  },
  {
    id: "12",
    name: "Turmeric Curcumin",
    description:
      "Bioavailable turmeric extract with curcumin for joint health and inflammation support. Enhanced with black pepper.",
    price: 31.99,
    rating: 4.5,
    image: "/product12.jpg",
    category: "Herbs",
    isBestSeller: false,
    inStock: true,
    tags: ["turmeric", "curcumin", "joints", "inflammation"],
  },
];

export const categories = [
  "All",
  "Multivitamins",
  "Omega-3",
  "Vitamins",
  "Probiotics",
  "Collagen",
  "Minerals",
  "Sports Nutrition",
  "Herbs",
];

export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $20", min: 0, max: 20 },
  { label: "$20 - $30", min: 20, max: 30 },
  { label: "$30 - $40", min: 30, max: 40 },
  { label: "Over $40", min: 40, max: Infinity },
];

export const sortOptions = [
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
  { value: "best-sellers", label: "Best Sellers First" },
];

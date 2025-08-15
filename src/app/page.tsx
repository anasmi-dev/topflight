"use client";

import { HeroSection } from "@/components/storefront/hero-section";
import { BestSellersCarousel } from "@/components/storefront/best-sellers-carousel";
import { FAQSection } from "@/components/storefront/faq-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BestSellersCarousel />
      <FAQSection />
    </>
  );
}

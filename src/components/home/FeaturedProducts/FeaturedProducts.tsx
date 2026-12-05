"use client";

import { useShop } from "@/context/ShopContext";
import { products } from "@/data/products";
import ProductCarousel from "@/components/common/ProductCarousel/ProductCarousel";

const MAX_FEATURED_PRODUCTS = 12;

export default function FeaturedProducts() {
  const { shopMode } = useShop();

  const featuredProducts = products
    .filter((product) => product.shopMode === shopMode && product.isFeatured)
    .slice(0, MAX_FEATURED_PRODUCTS);

  return (
    <ProductCarousel
      key={shopMode}
      products={featuredProducts}
      title="Kiemelt termékek"
      eyebrow={shopMode === "fishing" ? "Horgászat" : "Állateledel"}
      description="Válogass kiemelt termékeink közül!"
      viewAllHref={`/termekek?shop=${shopMode}`}
    />
  );
}

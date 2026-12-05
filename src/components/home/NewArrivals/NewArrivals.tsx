import { products } from "@/data/products";
import ProductCarousel from "@/components/common/ProductCarousel/ProductCarousel";

const MAX_NEW_PRODUCTS = 12;

export default function NewArrivals() {
  const newProducts = products
    .filter((product) => product.shopMode === "pet" && product.isNew)
    .slice(0, MAX_NEW_PRODUCTS);

  return (
    <ProductCarousel
      products={newProducts}
      title="Újdonságok"
      eyebrow="Frissen a kínálatban"
      description="Fedezd fel az állateledel-részleg legújabb termékeit!"
      viewAllHref="/termekek?shop=pet"
      showNewBadge
    />
  );
}

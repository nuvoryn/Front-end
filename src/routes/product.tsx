import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/nuvoryn/ProductPage";

export const Route = createFileRoute("/product")({
  component: ProductRoute,
});

function ProductRoute() {
  return <ProductPage />;
}

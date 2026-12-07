import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsExplorer from "@/components/ProductsExplorer";
import ProductSkeleton from "@/components/ProductSkeleton";
import { getProducts } from "@/lib/api";
export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse beauty, fragrances, furniture and groceries at Click Shop.",
};
async function ProductList() {
  const products = await getProducts(12);
  return <ProductsExplorer products={products} />;
}
export default function ProductsPage() {
  return (
    <div className="container products-page">
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <b>Products</b>
      </div>
      <div className="products-banner">
        <h1>All products</h1>
        <p>
          Search the collection or browse by category across beauty, fragrances,
          <br className="desktop-break" /> furniture and groceries.
        </p>
      </div>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductList />
      </Suspense>
    </div>
  );
}

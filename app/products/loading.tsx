import ProductSkeleton from "@/components/ProductSkeleton";
export default function Loading() {
  return (
    <div className="container products-page" aria-busy="true">
      <div className="breadcrumb">
        <div className="skeleton h-3 w-12" />
        <span>/</span>
        <div className="skeleton h-3 w-16" />
      </div>
      <div className="products-banner">
        <div className="skeleton h-10 w-64" />
        <div className="skeleton mt-4 h-4 w-96 max-w-full" />
      </div>
      <ProductSkeleton />
    </div>
  );
}

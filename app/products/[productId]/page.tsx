import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductPurchaseControls from "@/components/ProductPurchaseControls";
import { Check, Star, Truck, RotateCcw, ShoppingCart } from "lucide-react";
import { getProduct, getProducts } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";
import PageBackButton from "@/components/PageBackButton";
import { getProductImage } from "@/lib/referenceImages";
type Props = { params: Promise<{ productId: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.thumbnail],
    },
  };
}
export default async function ProductDetailPage({ params }: Props) {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product) notFound();
  const products = await getProducts(12);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  return (
    <div className="container detail-page">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <b>{product.title}</b>
      </div>
      <PageBackButton />
      <div className="detail-layout">
        <div className="detail-image">
          <Image
            src={getProductImage(product)}
            alt={product.title}
            width={800}
            height={800}
            priority
            className="h-full w-full object-cover"
          />
        </div>
        <div className="detail-copy">
          <div className="detail-tags">
            <span className="detail-category">{product.category}</span>
            <span>
              <Star size={13} fill="currentColor" /> {product.rating.toFixed(2)}
            </span>
            <p>{product.stock} in stock</p>
          </div>
          <h1>{product.title}</h1>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">
            ₹{product.price.toFixed(2)}{" "}
            <small>Inclusive of applicable taxes</small>
          </div>
          <div className="detail-actions">
            <ProductPurchaseControls product={product} />
            <button className="btn btn-buy">
              <ShoppingCart size={16} /> Buy now
            </button>
          </div>
          <div className="detail-benefits">
            <span>
              <Truck size={15} /> Express delivery
            </span>
            <span>
              <Check size={15} /> Quality checked
            </span>
            <span>
              <RotateCcw size={15} /> 7-day returns
            </span>
          </div>
          <div className="detail-information">
            <div>
              <span>Brand</span>
              <b>{product.brand || "Click Shop"}</b>
            </div>
            <div>
              <span>Category</span>
              <b className="capitalize">{product.category}</b>
            </div>
            <div>
              <span>Availability</span>
              <b>{product.stock} units</b>
            </div>
            <div>
              <span>SKU</span>
              <b>{product.id.toString().padStart(3, "0")}-CS-001</b>
            </div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <h2>You might also like</h2>
            <Link
              href={`/products?category=${product.category}`}
              className="section-view"
            >
              View all {product.category}
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}

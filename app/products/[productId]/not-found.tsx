import { ShoppingCart } from "lucide-react";
import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container py-24 text-center">
      <div className="empty-cart-icon">
        <ShoppingCart size={28} />
      </div>
      <p className="eyebrow">404 · Product not found</p>
      <h1 className="mt-3 text-3xl font-extrabold">
        We couldn’t find that product.
      </h1>
      <p className="muted mt-3">
        It may have been removed or the link may be incorrect.
      </p>
      <Link href="/products" className="btn btn-primary mt-7">
        Browse products
      </Link>
    </div>
  );
}

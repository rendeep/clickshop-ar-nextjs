"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Menu, ShoppingCart, X, Search } from "lucide-react";
import { useAppSelector } from "@/lib/hooks";
import CartView from "@/components/CartView";
export default function Header() {
  const pathname = usePathname();
  const count = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const closeCart = useCallback(() => setCartOpen(false), []);
  const links = [
    ["Home", "/"],
    ["Products", "/products"],
    ["About Us", "/about"],
    ["Contact Us", "/contact"],
  ];
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-logo">
            <Image
              src="/logo.jpg"
              alt="clickSHOP Online Stores"
              width={150}
              height={55}
              priority
            />
          </Link>
          <nav className="desktop-nav">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`nav-link ${pathname === href ? "active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <form className="header-search" action="/products">
              <Search size={16} />
              <input
                name="q"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                aria-label="Search products"
              />
            </form>
            <button
              onClick={() => setCartOpen(true)}
              className="cart-trigger"
              aria-label={`Open cart, ${count} items`}
            >
              <ShoppingCart size={16} />
              <span>Cart</span>
              <span className="cart-count">{count}</span>
            </button>
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav container">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {cartOpen && <CartView onClose={closeCart} />}
    </>
  );
}



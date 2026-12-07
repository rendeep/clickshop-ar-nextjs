// "use client";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname } from "next/navigation";
// import { useCallback, useState } from "react";
// import { Menu, ShoppingCart, X, Search } from "lucide-react";
// import { useAppSelector } from "@/lib/hooks";
// import CartView from "@/components/CartView";
// export default function Header() {
//   const pathname = usePathname();
//   const count = useAppSelector((state) =>
//     state.cart.items.reduce((total, item) => total + item.quantity, 0),
//   );
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const closeCart = useCallback(() => setCartOpen(false), []);
//   const links = [
//     ["Home", "/"],
//     ["Products", "/products"],
//     ["About Us", "/about"],
//     ["Contact Us", "/contact"],
//   ];
//   return (
//     <>
//       <header className="site-header">
//         <div className="container header-inner">
//           <Link href="/" className="brand-logo">
//             <Image
//               src="/logo.jpg"
//               alt="clickSHOP Online Stores"
//               width={150}
//               height={55}
//               priority
//             />
//           </Link>
//           <nav className="desktop-nav">
//             {links.map(([label, href]) => (
//               <Link
//                 key={href}
//                 href={href}
//                 className={`nav-link ${pathname === href ? "active" : ""}`}
//               >
//                 {label}
//               </Link>
//             ))}
//           </nav>
//           <div className="header-actions">
//             <form className="header-search" action="/products">
//               <Search size={16} />
//               <input
//                 name="q"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search products"
//                 aria-label="Search products"
//               />
//             </form>
//             <button
//               onClick={() => setCartOpen(true)}
//               className="cart-trigger"
//               aria-label={`Open cart, ${count} items`}
//             >
//               <ShoppingCart size={16} />
//               <span>Cart</span>
//               <span className="cart-count">{count}</span>
//             </button>
//             <button
//               className="mobile-menu"
//               onClick={() => setMenuOpen((v) => !v)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? <X size={22} /> : <Menu size={22} />}
//             </button>
//           </div>
//         </div>
//         {menuOpen && (
//           <nav className="mobile-nav container">
//             {links.map(([label, href]) => (
//               <Link
//                 key={href}
//                 href={href}
//                 className="nav-link"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 {label}
//               </Link>
//             ))}
//           </nav>
//         )}
//       </header>
//       {cartOpen && <CartView onClose={closeCart} />}
//     </>
//   );
// }

"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, ShoppingCart, X, Search, LoaderCircle } from "lucide-react";
import { useAppSelector } from "@/lib/hooks";
import { searchProducts } from "@/lib/api";
import type { Product } from "@/types/product";
import CartView from "@/components/CartView";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const count = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    const query = search.trim();
    if (query.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    setSearching(true);
    const timeout = window.setTimeout(async () => {
      try {
        const products = await searchProducts(query, controller.signal);
        setResults(products);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 300);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!searchRef.current?.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const links = [
    ["Home", "/"],
    ["Products", "/products"],
    ["About Us", "/about"],
    ["Contact Us", "/contact"],
  ];

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    if (!query) return;
    setShowResults(false);
    router.push(`/products?q=${encodeURIComponent(query)}`);
  }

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
            <div className="header-search-wrap" ref={searchRef}>
              <form
                className="header-search"
                onSubmit={submitSearch}
                role="search"
              >
                <Search size={16} aria-hidden="true" />
                <input
                  name="q"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowResults(true);
                  }}
                  onFocus={() => setShowResults(true)}
                  placeholder="Search products"
                  aria-label="Search products"
                  aria-autocomplete="list"
                  aria-expanded={showResults && search.trim().length >= 2}
                />
                {searching && (
                  <LoaderCircle
                    size={17}
                    className="search-spinner"
                    aria-label="Searching products"
                  />
                )}
              </form>
              {showResults && search.trim().length >= 2 && (
                <div
                  className="search-dropdown"
                  role="listbox"
                  aria-label="Product search results"
                >
                  {searching ? (
                    <div className="search-dropdown-status">
                      <LoaderCircle size={18} className="search-spinner" />
                      <span>Searching products...</span>
                    </div>
                  ) : results.length > 0 ? (
                    <>
                      {results.map((product) => (
                        <Link
                          href={`/products/${product.id}`}
                          className="search-result-item"
                          key={product.id}
                          role="option"
                          onClick={() => setShowResults(false)}
                        >
                          <Image
                            src={product.thumbnail}
                            alt=""
                            width={42}
                            height={42}
                            unoptimized
                          />
                          <span className="search-result-copy">
                            <strong>{product.title}</strong>
                            <small>₹{product.price.toFixed(2)}</small>
                          </span>
                        </Link>
                      ))}
                      <button
                        type="button"
                        className="search-view-all"
                        onClick={() => {
                          setShowResults(false);
                          router.push(
                            `/products?q=${encodeURIComponent(search.trim())}`,
                          );
                        }}
                      >
                        View all results
                      </button>
                    </>
                  ) : (
                    <div className="search-dropdown-status">
                      No matching products found
                    </div>
                  )}
                </div>
              )}
            </div>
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

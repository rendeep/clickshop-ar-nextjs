"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";
import { ShoppingCart } from "lucide-react";
const categoryNames = ["all", "beauty", "fragrances", "furniture", "groceries"];
export default function ProductsExplorer({
  products,
}: {
  products: Product[];
}) {
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    const result = products.filter(
      (p) =>
        (category === "all" || p.category.toLowerCase() === category) &&
        `${p.title} ${p.description} ${p.category}`
          .toLowerCase()
          .includes(search.toLowerCase().trim()),
    );
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [products, category, search, sort]);
  return (
    <>
      <div className="products-toolbar">
        <div className="category-pills">
          {categoryNames.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "selected" : ""}
            >
              {item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        <div className="products-sort">
          <span>
            {filtered.length} of {products.length} products
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>
      {search && (
        <div className="search-results-note">
          Search results for “{search}”{" "}
          <button onClick={() => setSearch("")}>Clear</button>
        </div>
      )}
      {filtered.length ? (
        <ProductGrid products={filtered} />
      ) : (
        <div className="empty-results">
          <div className="empty-cart-icon">
            <ShoppingCart size={28} />
          </div>
          <h2 className="mt-5">No products found</h2>
          <p>Try another search or category.</p>
          <button
            className="btn btn-outline mt-5"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

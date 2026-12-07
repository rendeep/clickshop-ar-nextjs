// import type { Product, ProductsResponse } from "@/types/product";
// const API = "https://dummyjson.com";
// export async function getProducts(limit = 30): Promise<Product[]> {
//   const response = await fetch(`${API}/products?limit=${limit}`, {
//     next: { revalidate: 300 },
//   });
//   if (!response.ok) throw new Error("Unable to load products");
//   const data = (await response.json()) as ProductsResponse;
//   return data.products;
// }
// export async function getProduct(id: string | number): Promise<Product | null> {
//   const response = await fetch(`${API}/products/${id}`, {
//     next: { revalidate: 300 },
//   });
//   if (response.status === 404) return null;
//   if (!response.ok) throw new Error("Unable to load product");
//   return (await response.json()) as Product;
// }


import type { Product, ProductsResponse } from "@/types/product";
const API = "https://dummyjson.com";
export async function getProducts(limit = 30): Promise<Product[]> {
  const response = await fetch(`${API}/products?limit=${limit}`, {
    next: { revalidate: 300 },
  });
  if (!response.ok) throw new Error("Unable to load products");
  const data = (await response.json()) as ProductsResponse;
  return data.products;
}
export async function getProduct(id: string | number): Promise<Product | null> {
  const response = await fetch(`${API}/products/${id}`, {
    next: { revalidate: 300 },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Unable to load product");
  return (await response.json()) as Product;
}

export async function searchProducts(
  query: string,
  signal?: AbortSignal,
): Promise<Product[]> {
  const trimmedQuery = query.trim();
  if (trimmedQuery.length < 2) return [];

  const response = await fetch(
    `${API}/products/search?q=${encodeURIComponent(trimmedQuery)}&limit=6`,
    { signal, cache: "no-store" },
  );
  if (!response.ok) throw new Error("Unable to search products");
  const data = (await response.json()) as ProductsResponse;
  return data.products;
}

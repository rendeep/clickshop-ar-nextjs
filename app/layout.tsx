import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import StoreProvider from "@/providers/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: {
    default: "Click Shop | Everyday shopping, made simple",
    template: "%s | Click Shop",
  },
  description:
    "Explore beauty, fragrances, furniture and groceries at Click Shop.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            closeButton={false}
            expand={false}
            visibleToasts={3}
            offset={18}
            toastOptions={{ classNames: { toast: "clickshop-toast" } }}
          />
        </StoreProvider>
      </body>
    </html>
  );
}

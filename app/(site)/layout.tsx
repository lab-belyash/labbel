import type { ReactNode } from "react";
import Footer from "@/components/footer";
import Header from "@/components/header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
      <Header />
      <main className="container mx-auto my-2 px-4 sm:px-6 lg:px-8 xl:px-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}

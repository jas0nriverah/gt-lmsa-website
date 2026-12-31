import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SitePage({ children, warm = false }: { children: ReactNode; warm?: boolean }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className={warm ? "chapter-wash" : undefined}>{children}</main>
      <Footer />
    </>
  );
}

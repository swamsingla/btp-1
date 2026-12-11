import { Inter } from "next/font/google";
import "./globals.css";
// Maths is typeset on the server now (see lib/markdown.js), so the only thing still
// needed from KaTeX is its stylesheet. Imported from the package rather than a CDN: the
// bundler emits the font files alongside it, so equations render with no network request
// and no client-side script at all.
import "katex/dist/katex.min.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Concept Compass — Learn Maths & Science, Concept by Concept",
  description: "Maths and Science for Grades 6–12 in English, Hindi, Telugu and Odia — every concept linked to what you need to know first",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className} h-full`} data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

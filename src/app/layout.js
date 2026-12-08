import { Inter } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import Navbar from "@/app/(components)/Navbar/Navbar";
import Footer from "@/app/(components)/Footer/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://portfolio-rana-adeels-projects.vercel.app"),
  title: "Rana Adeel | Web and Mobile App Developer",
  description:
    "Rana Adeel is a Web and Mobile App Developer offering website development, mobile app development, on-page SEO, technical SEO and performance optimization.",
  keywords: [
    "Rana Adeel",
    "Web Developer",
    "Mobile App Developer",
    "Full Stack Developer",
    "On-Page SEO",
    "Technical SEO",
    "Performance Optimization",
    "Next.js Developer",
    "React Developer",
  ],
  authors: [{ name: "Rana Adeel" }],
  creator: "Rana Adeel",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Rana Adeel | Web and Mobile App Developer",
    description:
      "Websites, mobile apps, SEO and performance optimization by Rana Adeel.",
    url: "https://portfolio-rana-adeels-projects.vercel.app",
    siteName: "Rana Adeel Portfolio",
    type: "website",
    images: [
      {
        url: "/pic1.png",
        width: 1533,
        height: 1410,
        alt: "Rana Adeel, Web and Mobile App Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rana Adeel | Web and Mobile App Developer",
    description:
      "Websites, mobile apps, SEO and performance optimization by Rana Adeel.",
    images: ["/pic1.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <NextTopLoader showSpinner={false} zIndex={0} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

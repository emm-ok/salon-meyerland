import type { Metadata } from "next";
import "./globals.css";
import { Manrope, Playfair_Display } from "next/font/google";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Upper Hand Salon | Premium Grooming in Houston",
    template: "%s | The Upper Hand Salon",
  },
  description:
    "Experience premium barbering and grooming at The Upper Hand Salon in Houston, Texas. Explore our services and book your next appointment.",
  applicationName: "The Upper Hand Salon",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

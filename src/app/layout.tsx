import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollArrow from "@/components/ScrollArrow";
import CursorGlow from "@/components/CursorGlow";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://new-portfolio-azaz.vercel.app"),

  title: {
    default: "Azaz Asfali Yasa | DevSecOps & Cloud Engineer",
    template: "%s | Azaz Asfali Yasa",
  },

  description:
    "DevSecOps & Cloud Engineer specializing in AWS, Kubernetes, CI/CD automation, infrastructure as code, and secure cloud architecture.",

  keywords: [
    "DevSecOps Engineer",
    "Cloud Engineer Indonesia",
    "AWS Engineer",
    "Kubernetes Engineer",
    "Infrastructure as Code",
    "Terraform",
    "Docker",
    "CI/CD",
    "Site Reliability Engineer",
    "Platform Engineer",
  ],

  authors: [{ name: "Azaz Asfali Yasa" }],
  creator: "Azaz Asfali Yasa",
  publisher: "Azaz Asfali Yasa",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://azazasfaliyasa.vercel.app",
    title: "Azaz Asfali Yasa | DevSecOps & Cloud Engineer",
    description:
      "Cloud & DevSecOps Engineer building scalable, secure, and production-grade infrastructure.",
    siteName: "Azaz Portfolio",
    images: [
      {
        url: "/og-image-azaz.png",
        width: 1200,
        height: 630,
        alt: "Azaz Asfali Yasa - DevSecOps & Cloud Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Azaz Asfali Yasa | DevSecOps Engineer",
    description:
      "Cloud & DevSecOps Engineer specializing in AWS, Kubernetes, Terraform, CI/CD.",
    images: ["/og-image-azaz.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative bg-white text-black dark:bg-black dark:text-white transition-colors duration-500 min-h-screen flex flex-col">

        {/* Background Layers */}
        <div className="aurora-bg pointer-events-none fixed inset-0 -z-10" />
        <div className="particles pointer-events-none fixed inset-0 -z-10" />
        <CursorGlow />

        <Navbar />

        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-6">
            {children}
          </div>
        </main>

        <Footer />
        <ScrollArrow />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Azaz Asfali Yasa",
              url: "https://azazasfaliyasa.vercel.app",
              jobTitle: "DevSecOps & Cloud Engineer",
              sameAs: [
                "https://github.com/azazasfaliyasa",
                "https://linkedin.com/in/azazasfaliyasa",
              ],
              knowsAbout: [
                "AWS",
                "Kubernetes",
                "Docker",
                "Terraform",
                "CI/CD",
                "Cloud Architecture",
                "DevSecOps",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
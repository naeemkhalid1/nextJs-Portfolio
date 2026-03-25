import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naeem Khalid — Senior MERN Stack & React Developer",
  description:
    "Senior MERN Stack & React Developer with 5+ years of experience building scalable SaaS and web applications for startups and product teams. Based in Lahore, Pakistan. Available for Remote, Freelance & Full-time roles.",
  keywords: [
    "Naeem Khalid",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Full Stack Developer",
    "Senior Developer",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Pakistan Developer",
    "Remote Developer",
    "SaaS Developer",
    "Web Application Developer",
  ],
  authors: [{ name: "Naeem Khalid" }],
  creator: "Naeem Khalid",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Naeem Khalid — Senior MERN Stack & React Developer",
    description:
      "Building Scalable SaaS & Web Apps for Startups & Product Teams. 5+ years experience. Available for Remote, Freelance & Full-time roles.",
    siteName: "Naeem Khalid Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Naeem Khalid — Senior MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naeem Khalid — Senior MERN Stack & React Developer",
    description:
      "Building Scalable SaaS & Web Apps for Startups & Product Teams.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL("https://naeemkhalid.dev"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text-primary font-inter antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

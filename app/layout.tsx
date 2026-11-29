import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0D10" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.social.website || "https://portfolio-hazel-gamma-94.vercel.app"),
  title: {
    default: `${PROFILE.name} | ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: `${PROFILE.name} is a Software Developer at Arizon Digital working across software development, e-commerce development, web development, and full-stack engineering.`,
  keywords: [
    "Kaviyarasu C",
    "Software Developer",
    "Full Stack Engineering",
    "E-Commerce Development",
    "Web Development",
    "React.js",
    "Next.js",
    "Headless Commerce",
    "BigCommerce Catalyst",
    "Makeswift",
    "TypeScript",
    "Node.js",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.social.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.social.website || "https://portfolio-hazel-gamma-94.vercel.app/",
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.bio,
    siteName: `${PROFILE.name} Portfolio`,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: `${PROFILE.name} — ${PROFILE.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.bio,
    images: ["/og-image.svg"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    worksFor: {
      "@type": "Organization",
      name: "Arizon Digital",
    },
    url: PROFILE.social.website || "https://portfolio-hazel-gamma-94.vercel.app",
    sameAs: [PROFILE.social.github, PROFILE.social.linkedin].filter(Boolean),
    knowsAbout: PROFILE.currentlyWorkingWith,
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if ('scrollRestoration' in history) {
                    history.scrollRestoration = 'manual';
                  }
                  if (!window.location.hash) {
                    window.scrollTo(0, 0);
                  }
                  var saved = localStorage.getItem('theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-content-primary antialiased font-sans min-h-screen flex flex-col transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: {
    default: "AI Jamin - Gujarat's #1 Land Marketplace",
    template: "%s | AI Jamin",
  },
  description:
    "Buy and sell verified agricultural & non-agricultural (NA) land with zero brokerage across Surat, Navsari & Gujarat on AI Jamin.",
  icons: {
    icon: [{ url: "/Favicon.png", type: "image/png" }],
    shortcut: "/Favicon.png",
    apple: "/Favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="icon" type="image/png" href="/Favicon.png" />
        <link rel="shortcut icon" href="/Favicon.png" />
        <link rel="apple-touch-icon" href="/Favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/pp-neue-montreal"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FDFDFD] text-[#0C1A2E]">
        {children}
      </body>
    </html>
  );
}

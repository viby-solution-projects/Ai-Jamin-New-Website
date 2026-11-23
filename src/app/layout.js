import "./globals.css";

export const metadata = {
  title: "AIJamin - Gujarat's #1 Land & Farmland App",
  description:
    "Experience fast & easy AnyRoR 7/12 land discovery, verified parcels & GPS walk on the AIJamin app",
  icons: {
    icon: "/Favicon.png",
    shortcut: "/Favicon.png",
    apple: "/Favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/pp-neue-montreal"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FDFDFD] text-[#0C1A2E]">
        {children}
      </body>
    </html>
  );
}

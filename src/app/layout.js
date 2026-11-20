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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#070b12] text-white">
        {children}
      </body>
    </html>
  );
}

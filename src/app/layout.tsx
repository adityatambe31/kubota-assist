import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kubota IT Support Portal",
  description: "Find IT troubleshooting steps or prepare a support request.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { GeistSans, GeistMono } from "geist/font"; // এখানে সঠিক ইমপোর্ট করা হয়েছে
import "./globals.css";

export const metadata: Metadata = {
  title: "My Awesome Website",
  description: "This is my amazing site",
  icons: {
    icon: "/favicon.ico", // public ফোল্ডার থেকে path
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // এখানে সঠিক ফন্ট ভ্যারিয়েবল ব্যবহার করা হয়েছে
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

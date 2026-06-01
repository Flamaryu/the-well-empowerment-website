import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Well Empowerment Association | Nurturing Growth & Empowerment",
  description: "The Well Empowerment Association is a registered 501(c)(3) nonprofit organization dedicated to providing education, mentorship, and support networks to empower women and strengthen communities.",
  keywords: ["Woman Empowerment", "Nonprofit", "The Well Association", "Mentorship for Women", "Community Support", "Growth and Leadership"],
  authors: [{ name: "The Well Empowerment Association" }],
  openGraph: {
    title: "The Well Empowerment Association",
    description: "Nurturing Growth, Fueling Empowerment. Join our supportive sanctuary providing tools and resources for women to thrive.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

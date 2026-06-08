import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Easton Park Tiny Barbershop | Precision Fades & Good Vibes',
  description: 'Experience top-notch haircuts and a welcoming atmosphere at Easton Park Tiny Barbershop in Austin. Book your next fade or style with Jay.',
  openGraph: {
    "title": "Easton Park Tiny Barbershop | Precision Fades & Good Vibes",
    "description": "Experience top-notch haircuts and a welcoming atmosphere at Easton Park Tiny Barbershop in Austin. Book your next fade or style with Jay.",
    "url": "https://eastonparkbarbershop.com",
    "siteName": "Easton Park Tiny Barbershop",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/barber-thinking-hairstyle-customer_23-2148298291.jpg",
        "alt": "Easton Park Tiny Barbershop Interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Easton Park Tiny Barbershop | Precision Fades & Good Vibes",
    "description": "Experience top-notch haircuts and a welcoming atmosphere at Easton Park Tiny Barbershop in Austin. Book your next fade or style with Jay.",
    "images": [
      "http://img.b2bpic.net/free-photo/barber-thinking-hairstyle-customer_23-2148298291.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

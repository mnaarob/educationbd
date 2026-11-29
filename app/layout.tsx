import type { Metadata } from "next";
import { Libre_Baskerville, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import { cookies, headers } from "next/headers";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getViewer } from "@/lib/auth";
import { SHELF_COOKIE, parseShelf } from "@/lib/shelf";
import { themeBoot } from "@/lib/theme";
import "./globals.css";

const serif = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["600", "700"],
  variable: "--font-serif-bn",
  display: "swap",
});

const sans = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-bn",
  display: "swap",
});

const latin = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-latin-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "পদার্থ",
    template: "%s · পদার্থ",
  },
  description: "এইচএসসির বাংলা, ইংরেজি, গণিত, পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞান। ছয়টি বিষয়ের পত্র ও অধ্যায় খোলা আছে।",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const viewer = await getViewer();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const shelf = parseShelf((await cookies()).get(SHELF_COOKIE)?.value ?? null);

  return (
    <html
      lang="bn"
      data-theme="dark"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${latin.variable}`}
    >
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="min-h-screen bg-paper text-body antialiased">
        <Header viewer={viewer} shelf={shelf} />
        <div className="mx-auto min-h-[70vh] max-w-[1160px] px-6 py-12 sm:px-10 sm:py-16">
          {children}
        </div>
        <Footer shelf={shelf} />
      </body>
    </html>
  );
}

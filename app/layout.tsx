import { Providers } from "@/components/providers";
import { americanTypewriter, inter } from "@/lib/fonts";
import { PAGE_META, pageMetadata } from "@/lib/metadata";
import "./globals.css";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.home.title,
    PAGE_META.home.description,
    "/",
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
    <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className={`${inter.variable} ${americanTypewriter.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "../../public/fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/Inter-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/Inter-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const americanTypewriter = localFont({
  src: [
    { path: "../../public/fonts/AmericanTypewriter-Light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/AmericanTypewriter.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-american-typewriter",
  display: "swap",
});

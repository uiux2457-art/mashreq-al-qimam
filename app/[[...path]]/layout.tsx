import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "../globals.css";
import { language, type RouteProps } from "@/lib/site";

const main = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--main",
});
const display = localFont({
  src: "../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--display",
});
const script = localFont({
  src: "../../node_modules/@fontsource/pinyon-script/files/pinyon-script-latin-400-normal.woff2",
  variable: "--script",
});
const arabic = localFont({
  src: "../../node_modules/@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wght-normal.woff2",
  weight: "100 900",
  variable: "--arabic",
  preload: false,
});

export default async function Layout({
  children,
  params,
}: RouteProps & { children: React.ReactNode }) {
  const { ar } = language(await params);
  return (
    <html
      lang={ar ? "ar" : "en"}
      dir={ar ? "rtl" : "ltr"}
      className={[main, display, script, arabic]
        .map((f) => f.variable)
        .join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}

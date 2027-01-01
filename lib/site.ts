export type RouteProps = { params: Promise<{ path?: string[] }> };
export type Locale = { ar: boolean };
export function language({ path = [] }: { path?: string[] }) {
  const ar = path[0] === "ar";
  return { ar, route: "/" + path.slice(ar ? 1 : 0).join("/") };
}
export function localize(ar: boolean) {
  return {
    t: (en: string, arabic: string) => (ar ? arabic : en),
    url: (path: string) => (ar ? "/ar" + (path === "/" ? "" : path) : path),
    lang: ar ? ("ar" as const) : ("en" as const),
  };
}
export const links = [
  { path: "/", en: "Home", ar: "الرئيسية" },
  { path: "/about", en: "About Us", ar: "من نحن" },
  { path: "/services", en: "Services", ar: "خدماتنا" },
  { path: "/invest-in-saudi", en: "Invest in Saudi", ar: "استثمر في السعودية" },
  { path: "/contact", en: "Contact", ar: "تواصل معنا" },
  { path: "/business-setup", en: "Business Setup", ar: "تأسيس الأعمال" },
  { path: "/faqs", en: "FAQs", ar: "الأسئلة الشائعة" },
];
export const phones = ["+966 55 916 6665", "+966 59 999 9677"];
export const number = (i: number) => String(i + 1).padStart(2, "0");

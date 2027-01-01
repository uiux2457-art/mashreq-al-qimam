import { ArrowUpRight } from "lucide-react";
import { localize, type Locale } from "@/lib/site";
export function Brand({ ar }: Locale) {
  const { t, url } = localize(ar);
  return (
    <a
      className="brand"
      href={url("/")}
      aria-label={t("Mashreq Al Qimam EST. home", "الرئيسية، مشارق القمم")}
    >
      <img src="/ms.png" alt="" className="ms-logo" />
      <span>
        {t("Mashreq Al Qimam EST.", "مشارق القمم")}
      </span>
    </a>
  );
}
export function Button({
  href,
  children,
  light = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <a className={`action ${light ? "light" : ""} ${className}`} href={href}>
      {children}
      <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.7} />
    </a>
  );
}
export function Label({
  n,
  children,
}: {
  n: string;
  children: React.ReactNode;
}) {
  return (
    <div className="eyebrow">
      <span>{n}</span>
      <span>/</span>
      {children}
    </div>
  );
}
export function Photo({
  name,
  alt = "",
  className = "",
  eager = false,
}: {
  name: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      src={`/images/${name}.webp`}
    />
  );
}

"use client";
import { Globe, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { links, localize, type Locale } from "@/lib/site";
import { Brand, Button } from "./common";

export default function Navigation({
  ar,
  route,
  whatsapp,
}: Locale & { route: string; whatsapp: string }) {
  const { url, t, lang } = localize(ar);
  const menu = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const home = route === "/";
  useEffect(() => {
    if (route === "/contact") setQuery(location.search);
    const check = () => setScrolled(scrollY > (home ? innerHeight * 0.22 : 30));
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [home, route]);

  const items = links.map((link) => (
    <a
      key={link.path}
      href={url(link.path)}
      aria-current={
        route === link.path ||
        (link.path === "/services" && route.startsWith("/services/"))
          ? "page"
          : undefined
      }
    >
      {link[lang]}
    </a>
  ));
  const cta = (
    <Button href={url("/contact")} light>
      {t("Get Consultation", "اطلب استشارة")}
    </Button>
  );
  return (
    <>
      <header
        className={`mast ${!home ? "inner" : ""} ${scrolled ? "down" : ""}`}
      >
        <Brand ar={ar} />
        <nav aria-label={t("Main", "التنقل الرئيسي")} className="glass-nav">
          {items.slice(0, 5)}
        </nav>
        <div className="tools flex items-center">
          <a
            href={localize(!ar).url(route) + query}
            hrefLang={ar ? "en" : "ar"}
            aria-label={t("العربية", "English")}
            className="language flex items-center"
            dir="ltr"
          >
            <Globe size={18} strokeWidth={1.6} />
            <span className={ar ? "inactive" : ""}>EN</span>
            <span className="slash">/</span>
            <span className={!ar ? "inactive" : ""}>AR</span>
          </a>
          {cta}
          <button
            className="menu-open"
            aria-label={t("Open menu", "افتح القائمة")}
            onClick={() => menu.current?.showModal()}
          >
            <Menu size={21} />
          </button>
        </div>
      </header>
      <dialog
        className="menu"
        ref={menu}
        data-lenis-prevent=""
        aria-label={t("Site menu", "قائمة الموقع")}
      >
        <div className="flex items-center justify-between">
          <Brand ar={ar} />
          <button
            className="circle"
            aria-label={t("Close", "إغلاق")}
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav>{items}</nav>
        {cta}
      </dialog>
      {whatsapp && (
        <a
          className={`whatsapp circle ${!home || scrolled ? "solid" : ""}`}
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("Chat on WhatsApp", "تواصل عبر واتساب")}
        >
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            width="26"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.65 22.48 4 28.4l6.15-1.6a12.1 12.1 0 1 0-4.5-4.32ZM7.9 22.2l-.25-.4a10.1 10.1 0 1 1 3 3l-.38-.22-3.42.9z"
            />
            <path d="M11.1 10.1q-2.6 2.22-.48 5.76c2.55 4.4 7.6 7.7 10.8 5.27.69-.55 1.12-2.1.65-2.42l-3-1.5q-.55-.27-.88.22l-1.06 1.28q-.27.3-.83.05a10.33 10.33 0 0 1-3.7-3.34q-.29-.42.03-.75l.96-1.24q.2-.34.01-.74l-1.15-2.6q-.2-.41-1.35.01Z" />
          </svg>
        </a>
      )}
    </>
  );
}

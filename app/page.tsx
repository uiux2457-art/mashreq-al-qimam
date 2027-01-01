import { notFound } from "next/navigation";
import Hero from "@/components/hero";
import Navigation from "@/components/navigation";
import Motion from "@/components/motion";
import { About, FAQs, Footer } from "@/components/editorial";
import { ServiceDetail, Services } from "@/components/services";
import Invest from "@/components/invest";
import Process from "@/components/process";
import Contact from "@/components/contact";
import { language, links, localize, type RouteProps } from "@/lib/site";
import { services } from "@/lib/services";

export function generateStaticParams() {
  const pages = [
    ...links.map((l) => l.path),
    ...services(false).map((s) => "/services/" + s.slug),
  ];
  return pages.flatMap((page) => {
    const parts = page.split("/").filter(Boolean);
    return [{ path: parts }, { path: ["ar", ...parts] }];
  });
}
export async function generateMetadata({ params }: RouteProps) {
  const { route, ar } = language(await params),
    { lang, t } = localize(ar);
  const title =
    route === "/"
      ? t("Invest in Saudi Arabia", "استثمر في السعودية")
      : (links.find((l) => l.path === route)?.[lang] ??
        services(ar).find((s) => "/services/" + s.slug === route)?.title);
  return {
    title: (title || "404") + " | " + t("Mashreq Al Qimam EST.", "مشارق القمم"),
    description: t(
      "Business setup, investment licensing, accounting, tax and HR services for local and international investors, based in Jeddah, Saudi Arabia.",
      "خدمات تأسيس الشركات وتراخيص الاستثمار والمحاسبة والزكاة والموارد البشرية للمستثمرين المحليين والدوليين من جدة، السعودية.",
    ),
  };
}
export default async function Page({ params }: RouteProps) {
  const { ar, route } = language(await params);
  const whatsapp = (process.env.WHATSAPP_NUMBER ?? "966559166665").replace(
    /\D/g,
    "",
  );
  const index = services(ar).findIndex((s) => "/services/" + s.slug === route);
  function content() {
    switch (route) {
      case "/":
        return (
          <>
            <Hero ar={ar} />
            <About ar={ar} />
            <Services ar={ar} />
            <Invest ar={ar} />
            <Process ar={ar} />
            <Contact ar={ar} />
          </>
        );
      case "/about":
        return <About ar={ar} full />;
      case "/services":
        return <Services ar={ar} full />;
      case "/invest-in-saudi":
        return <Invest ar={ar} full />;
      case "/contact":
        return <Contact ar={ar} full />;
      case "/business-setup":
        return <Process ar={ar} full />;
      case "/faqs":
        return <FAQs ar={ar} />;
      default:
        if (index >= 0) return <ServiceDetail ar={ar} index={index} />;
        notFound();
    }
  }
  return (
    <>
      <Navigation ar={ar} route={route} whatsapp={whatsapp} />
      <main id="top" className={route === "/" ? "home" : "interior"}>
        {content()}
      </main>
      <Footer ar={ar} />
      <Motion />
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { localize, number, type Locale } from "@/lib/site";
import { services, type Service } from "@/lib/services";
import { Label, Photo, Button } from "./common";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { moveTo } from "@/lib/scroll";
gsap.registerPlugin(ScrollTrigger);

function Card({
  service,
  index,
  ar,
}: { service: Service; index: number } & Locale) {
  return (
    <a
      href={localize(ar).url("/services/" + service.slug)}
      className="service-card"
    >
      <Photo name={service.image} />
      <span className="card-id">{number(index)}</span>
      <span className="card-text">
        <span className="card-title">
          {service.title}
          <ArrowUpRight size={28} strokeWidth={1.45} />
        </span>
        <span>{service.intro}</span>
      </span>
    </a>
  );
}

export function Services({ ar, full = false }: Locale & { full?: boolean }) {
  const { url, t } = localize(ar);
  const catalog = services(ar);
  const area = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [edge, setEdge] = useState("start");
  const dir = ar ? -1 : 1;
  useEffect(() => {
    const section = area.current,
      row = rail.current;
    if (!row || !section || full) return;
    const sync = () => {
      const offset = Math.abs(row.scrollLeft),
        total = row.scrollWidth - row.clientWidth;
      setEdge(offset < 3 ? "start" : offset >= total - 3 ? "end" : "");
      section.style.setProperty(
        "--position",
        String((offset + row.clientWidth) / row.scrollWidth),
      );
    };
    row.addEventListener("scroll", sync);
    sync();
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 1024px) and (min-height: 670px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        trigger.current = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            section.style.height =
              innerHeight + (row.scrollWidth - row.clientWidth) * 0.8 + "px";
          },
          onUpdate: (self) => {
            row.scrollLeft =
              dir * self.progress * (row.scrollWidth - row.clientWidth);
          },
        });
        return () => {
          section.style.height = "";
          trigger.current = null;
        };
      },
    );
    return () => {
      row.removeEventListener("scroll", sync);
      media.revert();
    };
  }, [dir, full]);
  function go(offset: number) {
    const row = rail.current!;
    const max = row.scrollWidth - row.clientWidth;
    const value = Math.min(
      max,
      Math.max(
        0,
        Math.abs(row.scrollLeft) +
          offset *
            (row.children[0].clientWidth +
              parseFloat(getComputedStyle(row).gap)),
      ),
    );
    const pin = trigger.current;
    if (pin && max > 0)
      moveTo(pin.start + (value / max) * (pin.end - pin.start));
    else
      row.scrollTo({
        left: dir * value,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  const Heading = full ? "h1" : "h2";
  return (
    <section
      id="services"
      ref={area}
      className={full ? "catalog section" : "rail-area"}
    >
      <div className={full ? "" : "rail-sticky"}>
        <div className="service-heading">
          <div>
            <Label n="02">{t("Services", "خدماتنا")}</Label>
            <Heading>
              {t("Everything Your Business Needs.", "كل ما تحتاجه أعمالك.")}
            </Heading>
          </div>
          {!full && (
            <div className="flex gap-2">
              <button
                aria-label={t("Previous service", "الخدمة السابقة")}
                disabled={edge === "start"}
                className="circle"
                onClick={() => go(-1)}
              >
                <ArrowLeft className="directional" />
              </button>
              <button
                aria-label={t("Next service", "الخدمة التالية")}
                disabled={edge === "end"}
                className="circle"
                onClick={() => go(1)}
              >
                <ArrowRight className="directional" />
              </button>
            </div>
          )}
        </div>
        <div className={full ? "catalog-grid" : "rail"} ref={rail}>
          {catalog.map((service, i) => (
            <Card service={service} ar={ar} index={i} key={service.slug} />
          ))}
        </div>
        {!full && (
          <div className="rail-base">
            <div className="rail-meter" />
            <a href={url("/services")}>
              {t("View all services", "كل الخدمات")} <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function ServiceDetail({ ar, index }: Locale & { index: number }) {
  const { t, url } = localize(ar),
    catalog = services(ar),
    item = catalog[index];
  const next = catalog[(index + 1) % catalog.length];
  return (
    <article className="section detail">
      <div>
        <a className="back" href={url("/services")}>
          <ArrowLeft className="directional" size={16} />
          {t("All services", "كل الخدمات")}
        </a>
        <Label n={number(index)}>{t("Service", "الخدمة")}</Label>
        <h1>{item.title}</h1>
        <p className="copy">{item.description}</p>
        <ul>
          {item.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <Button href={url("/contact") + "?service=" + item.slug}>
          {t("Request a Consultation", "اطلب استشارة")}
        </Button>
      </div>
      <div>
        <Photo name={item.image} eager />
        <a className="next-link" href={url("/services/") + next.slug}>
          <small>{t("Next service", "الخدمة التالية")}</small>
          {next.title}
          <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}

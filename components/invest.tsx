"use client";
import { useState, useRef, useEffect } from "react";
import { MapPin } from "lucide-react";
import { outline, position, project } from "@/lib/geo";
import { localize, type Locale } from "@/lib/site";
import { Label, Button } from "./common";

function MapView({ ar }: Locale) {
  const { t } = localize(ar);
  const markers = [
    {
      coord: [46.72, 24.71],
      name: t("Riyadh", "الرياض"),
      note: t(
        "The capital brings government offices, financial institutions and corporate headquarters together.",
        "تجمع العاصمة الجهات الحكومية والمؤسسات المالية والمقار الرئيسية للشركات.",
      ),
    },
    {
      coord: [39.17, 21.55],
      name: t("Jeddah", "جدة"),
      note: t(
        "Our home city on the Red Sea connects importers and exporters with international shipping routes.",
        "مدينتنا على البحر الأحمر تربط المستوردين والمصدرين بخطوط الملاحة الدولية.",
      ),
    },
    {
      coord: [50.1, 26.42],
      name: t("Dammam", "الدمام"),
      note: t(
        "A Gulf port and industrial center serving energy, manufacturing and logistics businesses.",
        "ميناء على الخليج ومركز صناعي يخدم قطاعات الطاقة والتصنيع والخدمات اللوجستية.",
      ),
    },
    {
      coord: [35.2, 28.38],
      name: t("NEOM", "نيوم"),
      note: t(
        "A development region in the northwest with projects in infrastructure, tourism and technology.",
        "منطقة تطوير في شمال غرب المملكة تضم مشاريع في البنية التحتية والسياحة والتقنية.",
      ),
    },
  ];
  const [city, setCity] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    let dispose: (() => void) | undefined,
      ended = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/lib/relief")
          .then(({ renderMap }) => {
            if (!ended) dispose = renderMap(element);
          })
          .catch(() => {
            /* Keep the SVG map visible. */
          });
      },
      { rootMargin: "250px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      ended = true;
      dispose?.();
    };
  }, []);
  const [x, y] = project(markers[city].coord);
  return (
    <div className="map-view">
      <div
        className="terrain"
        dir="ltr"
        role="group"
        aria-label={t("Explore Saudi Arabia by city", "استكشف مدن السعودية")}
      >
        <canvas aria-hidden ref={canvas} />
        <svg className="map-fallback" viewBox="-12.5 -10 25 20" aria-hidden>
          <polygon
            fill="#765b78"
            stroke="#d6b57b"
            strokeWidth=".04"
            points={outline.map(([x, y]) => x + "," + -y).join(" ")}
          />
        </svg>
        <svg className="arcs" viewBox="-12.5 -10 25 20" aria-hidden key={city}>
          {markers.map(({ name, coord }, i) => {
            const [u, v] = project(coord);
            const apex =
              Math.max(y, v) + Math.min(3, Math.hypot(x - u, y - v) * 0.32);
            return i === city ? null : (
              <path
                key={name}
                d={`M${x},${-y} Q${(x + u) / 2},${-apex} ${u},${-v}`}
                pathLength="1"
              />
            );
          })}
        </svg>
        {markers.map(({ name, coord }, i) => (
          <button
            className="marker"
            key={name}
            style={position(coord)}
            aria-pressed={i === city}
            onClick={() => setCity(i)}
          >
            <span />
            {name}
          </button>
        ))}
      </div>
      <div className="city-info" aria-live="polite">
        <h3>
          <MapPin size={20} />
          {markers[city].name}
        </h3>
        <p>{markers[city].note}</p>
      </div>
    </div>
  );
}
export default function Invest({
  ar,
  full = false,
}: Locale & { full?: boolean }) {
  const { t, url } = localize(ar);
  const points = [
    [
      t("Strategic Global Location", "موقع عالمي استراتيجي"),
      t(
        "Red Sea and Arabian Gulf ports connect Saudi businesses to shipping routes across Asia, Africa and Europe.",
        "تربط موانئ البحر الأحمر والخليج العربي الشركات بخطوط الشحن بين آسيا وأفريقيا وأوروبا.",
      ),
    ],
    [
      t("Vision 2030", "رؤية ٢٠٣٠"),
      t(
        "The national development plan sets out priorities for expanding private enterprise and developing new industries.",
        "تحدد الرؤية أولويات تنمية القطاع الخاص وتطوير صناعات جديدة.",
      ),
    ],
    [
      t("Economic Diversification", "التنوع الاقتصادي"),
      t(
        "Tourism, mining, entertainment and digital services are among the sectors growing alongside energy.",
        "تنمو قطاعات السياحة والتعدين والترفيه والخدمات الرقمية إلى جانب الطاقة.",
      ),
    ],
    [
      t("Growing Investment Opportunities", "فرص استثمارية متنامية"),
      t(
        "New destinations and urban projects create demand for suppliers, contractors and professional services.",
        "تحتاج الوجهات والمشاريع الحضرية الجديدة إلى مورّدين ومقاولين وخدمات مهنية.",
      ),
    ],
    [
      t("Modern Infrastructure", "بنية تحتية حديثة"),
      t(
        "Airports, ports, railways and digital networks support the movement of people, goods and information.",
        "تدعم المطارات والموانئ والسكك الحديدية والشبكات الرقمية تنقل الأفراد والسلع والمعلومات.",
      ),
    ],
    [
      t("International Business Potential", "آفاق الأعمال الدولية"),
      t(
        "Foreign investors can explore local entities, partnerships and branches, subject to sector and activity requirements.",
        "يمكن للمستثمرين الأجانب دراسة تأسيس شركات أو شراكات أو فروع حسب متطلبات القطاع والنشاط.",
      ),
    ],
  ];
  const Heading = full ? "h1" : "h2";
  return (
    <section className="section investment" id="invest">
      <div>
        <Label n="03">
          {t("Invest in Saudi Arabia", "استثمر في السعودية")}
        </Label>
        <Heading>{t("A Kingdom of Opportunity.", "مملكة الفرص.")}</Heading>
        <div className="topics">
          {points.map(([title, body], i) => (
            <details key={title} name="opportunity" open={i === 0}>
              <summary>{title}</summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
        <Button light href={url(full ? "/contact" : "/invest-in-saudi")}>
          {full
            ? t("Talk to an Advisor", "تحدث مع مستشار")
            : t("Explore Investment", "استكشف الاستثمار")}
        </Button>
      </div>
      <MapView ar={ar} />
    </section>
  );
}

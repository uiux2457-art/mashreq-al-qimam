"use client";
import { useRef, useState, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { moveTo } from "@/lib/scroll";
import { localize, number, type Locale } from "@/lib/site";
import { Label, Button, Photo } from "./common";
gsap.registerPlugin(ScrollTrigger);

export default function Process({
  ar,
  full = false,
}: Locale & { full?: boolean }) {
  const { t, url } = localize(ar);
  const steps = [
    [
      "meeting",
      t("Initial Consultation", "الاستشارة الأولية"),
      t(
        "Tell us what you plan to offer, who will own the company and where you want to operate.",
        "أخبرنا بما تخطط لتقديمه ومن سيملك الشركة وأين ستزاول النشاط.",
      ),
    ],
    [
      "engineers",
      t("Business Activity Assessment", "تقييم النشاط التجاري"),
      t(
        "We identify the activities that fit your business and check the requirements for each one.",
        "نحدد الأنشطة المناسبة لمشروعك ونراجع متطلبات كل نشاط.",
      ),
    ],
    [
      "sign",
      t("Documentation & Preparation", "إعداد المستندات وتجهيزها"),
      t(
        "We prepare a checklist for each shareholder and review incorporation documents, translations and attestations.",
        "نعد قائمة لكل شريك ونراجع وثائق التأسيس والترجمات والتصديقات.",
      ),
    ],
    [
      "flag",
      t("Investment Licensing & Registration", "الترخيص الاستثماري والتسجيل"),
      t(
        "We coordinate investment registration where required and help submit the commercial registration application.",
        "ننسق التسجيل الاستثماري عند الحاجة ونساعد في تقديم طلب السجل التجاري.",
      ),
    ],
    [
      "retail",
      t("Government Procedures", "الإجراءات الحكومية"),
      t(
        "We work through the applicable municipal, tax, labor and social insurance registrations.",
        "نتابع الإجراءات البلدية والضريبية وتسجيلات العمل والتأمينات الاجتماعية اللازمة.",
      ),
    ],
    [
      "investor",
      t("Business Launch & Ongoing Support", "إطلاق الأعمال والدعم المستمر"),
      t(
        "We review your launch checklist and agree on support for bookkeeping, payroll and renewals.",
        "نراجع استعدادات الإطلاق ونتفق على دعم المحاسبة والرواتب وتجديد الرخص.",
      ),
    ],
  ];
  const [active, select] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const root = list.current!;
    const ctx = gsap.context(() => {
      const nodes = [...root.children] as HTMLElement[];
      const progress = () => {
        const line = innerHeight * 0.55;
        let current = 0;
        nodes.forEach((el, index) => {
          if (el.getBoundingClientRect().top < line) current = index;
        });
        select(current);
      };
      ScrollTrigger.create({
        trigger: root,
        start: "top 70%",
        end: "bottom 25%",
        onUpdate: progress,
        onRefresh: progress,
      });
    });
    return () => ctx.revert();
  }, []);
  const Heading = full ? "h1" : "h2";
  return (
    <section className="section process" id="setup">
      <div className="process-intro" data-reveal={!full ? "" : undefined}>
        <Label n="04">{t("Business Setup", "تأسيس الأعمال")}</Label>
        <Heading>
          {t("From Vision to Business.", "من الرؤية إلى التأسيس.")}
        </Heading>
      </div>
      <div className="process-grid">
        <div className="step-visual">
          {steps.map(([photo], i) => (
            <Photo
              key={photo}
              name={photo}
              className={active === i ? "show" : ""}
            />
          ))}
          <div className="count" dir="ltr">
            {number(active)} <span>/ 06</span>
          </div>
        </div>
        <div>
          <ol
            ref={list}
            style={{ "--progress": (active + 1) / 6 } as React.CSSProperties}
          >
            {steps.map(([photo, title, text], i) => (
              <li key={title} aria-current={active === i ? "step" : undefined}>
                <button
                  onClick={(e) => {
                    select(i);
                    const box = e.currentTarget
                      .closest("li")!
                      .getBoundingClientRect();
                    moveTo(scrollY + box.top + (box.height - innerHeight) / 2);
                  }}
                >
                  <span>{number(i)}</span>
                  {title}
                </button>
                <p className="copy">{text}</p>
                <Photo name={photo} />
              </li>
            ))}
          </ol>
          <Button href={url(full ? "/contact" : "/business-setup")}>
            {full
              ? t("Get Consultation", "اطلب استشارة")
              : t("Explore Business Setup", "استكشف خطوات التأسيس")}
          </Button>
        </div>
      </div>
    </section>
  );
}

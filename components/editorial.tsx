import { ArrowUp } from "lucide-react";
import { localize, links, type Locale } from "@/lib/site";
import { Brand, Button, Label, Photo } from "./common";

export function About({ ar, full = false }: Locale & { full?: boolean }) {
  const { t, url } = localize(ar);
  const Heading = full ? "h1" : "h2";
  return (
    <section className="section about" id="about">
      <div className="about-photo">
        <Photo
          name="corniche"
          alt={t("Jeddah waterfront at sunset", "واجهة جدة البحرية عند الغروب")}
          eager={full}
        />
        <Photo name="glass" eager={full} />
      </div>
      <div data-reveal={!full ? "" : undefined}>
        <Label n="01">{t("About Us", "من نحن")}</Label>
        <Heading>
          {t(
            "Your Gateway to Business in Saudi Arabia.",
            "بوابتك إلى الأعمال في السعودية.",
          )}
        </Heading>
        <p className="copy">
          {t(
            "Mashreq Al Qimam EST. provides comprehensive business services for local and international investors. Based in Jeddah, we support entrepreneurs through company formation, regulatory procedures and ongoing business operations.",
            "تقدّم مشارق القمم خدمات أعمال متكاملة للمستثمرين المحليين والدوليين. من مقرّنا في جدة، ندعم رواد الأعمال في تأسيس الشركات والإجراءات التنظيمية وإدارة العمليات المستمرة.",
          )}
        </p>
        {full && (
          <p className="copy">
            {t(
              "A founder opening a shop in Jeddah and an overseas company registering a branch start with different questions. We look at the proposed activity, ownership and location first. Then we outline which documents, licenses and ongoing filings apply to your business.",
              "تختلف أسئلة صاحب متجر جديد في جدة عن أسئلة شركة أجنبية تفتتح فرعاً. نبدأ بدراسة النشاط والملكية والموقع، ثم نوضح الوثائق والتراخيص والإقرارات الدورية التي يحتاجها مشروعك.",
            )}
          </p>
        )}
        <Button href={url(full ? "/services" : "/about")}>
          {full
            ? t("Explore Services", "استكشف الخدمات")
            : t("Discover More", "اكتشف المزيد")}
        </Button>
      </div>
    </section>
  );
}
export function FAQs({ ar }: Locale) {
  const { t, url } = localize(ar);
  const questions = [
    [
      t(
        "Can a foreign investor start a business in Saudi Arabia?",
        "هل يمكن لمستثمر أجنبي تأسيس شركة في السعودية؟",
      ),
      t(
        "Yes. The route depends on your activity and ownership structure. Some activities require separate approvals or are restricted. We check the applicable requirements before you prepare the application.",
        "نعم. يعتمد المسار على النشاط وهيكل الملكية. بعض الأنشطة مقيّدة أو تتطلب موافقات خاصة. نتحقق من المتطلبات قبل تحضير طلبك.",
      ),
    ],
    [
      t(
        "What should I bring to the first consultation?",
        "ماذا أحتاج للاستشارة الأولى؟",
      ),
      t(
        "A short description of your business, the proposed owners, your preferred city and any existing registrations will help us identify the next steps. Please keep identity documents out of the contact form.",
        "يفيدنا وصف موجز للنشاط وبيانات الملاك المقترحين والمدينة والسجلات القائمة لتحديد الخطوات التالية. يرجى عدم إرسال وثائق الهوية عبر نموذج التواصل.",
      ),
    ],
    [
      t("How long does registration take?", "كم يستغرق التسجيل؟"),
      t(
        "Timing varies by activity, documentation and government review. We can outline the sequence and estimate timing once we know which approvals you need.",
        "تختلف المدة بحسب النشاط وجاهزية المستندات ومراجعة الجهات المختصة. يمكننا تقدير المدة بعد تحديد الموافقات المطلوبة.",
      ),
    ],
    [
      t(
        "How much does it cost to set up a company?",
        "كم تبلغ تكلفة تأسيس شركة؟",
      ),
      t(
        "Government fees, translations and professional services vary by legal structure and activity. Request a consultation for a breakdown based on your project.",
        "تختلف الرسوم الحكومية وتكاليف الترجمة والخدمات حسب الشكل القانوني والنشاط. اطلب استشارة لتقدير تكاليف مشروعك.",
      ),
    ],
    [
      t(
        "Does commercial registration cover my premises?",
        "هل يغني السجل التجاري عن رخصة الموقع؟",
      ),
      t(
        "Your premises may also need a municipal license and sector approvals. Check the location requirements for your activity before signing a lease.",
        "قد يتطلب موقعك رخصة بلدية وموافقات قطاعية. تحقق من متطلبات الموقع لنشاطك قبل توقيع عقد الإيجار.",
      ),
    ],
    [
      t(
        "Can you support an existing business?",
        "هل تقدمون خدمات للمنشآت القائمة؟",
      ),
      t(
        "Yes. We assist with accounting, zakat and tax returns, employment files, visa requests, license renewals and business planning.",
        "نعم. نساعد في المحاسبة وإقرارات الزكاة والضرائب وملفات العمل والتأشيرات وتجديد الرخص وتخطيط الأعمال.",
      ),
    ],
  ];
  return (
    <section className="section faq">
      <div>
        <Label n="06">{t("FAQs", "أسئلة شائعة")}</Label>
        <h1>{t("Frequently Asked Questions.", "الأسئلة الشائعة.")}</h1>
      </div>
      <div>
        <div className="topics">
          {questions.map(([q, a], i) => (
            <details key={q} name="questions" open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <Button href={url("/contact")}>
          {t("Ask a Question", "اطرح سؤالك")}
        </Button>
      </div>
    </section>
  );
}

export function Footer({ ar }: Locale) {
  const { t, url, lang } = localize(ar);
  return (
    <footer>
      <div>
        <Brand ar={ar} />
        <nav>
          {links.slice(1).map((l) => (
            <a href={url(l.path)} key={l.path}>
              {l[lang]}
            </a>
          ))}
        </nav>
      </div>
      <div>
        <span>
          © {new Date().getFullYear()}{" "}
          {t(
            "Mashreq Al Qimam EST. – General Services",
            "مشارق القمم للخدمات العامة",
          )}
        </span>
        <a href="#top">
          {t("Back to top", "أعلى الصفحة")} <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}

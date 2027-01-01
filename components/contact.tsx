"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, MapPin, Phone, Check } from "lucide-react";
import { localize, phones, type Locale } from "@/lib/site";
import { Label } from "./common";
import { services } from "@/lib/services";
import { limits, validate } from "@/lib/consultation";

export default function Contact({
  ar,
  full = false,
}: Locale & { full?: boolean }) {
  const { t } = localize(ar);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const select = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get("service");
    if (
      requested &&
      select.current &&
      services(ar).some((s) => s.slug === requested)
    )
      select.current.value = requested;
  }, [ar, saved]);
  const invalid = t(
    "Check the fields, including your email and a phone number with 7 to 15 digits.",
    "تحقق من الحقول والبريد الإلكتروني ورقم الهاتف المكوّن من ٧ إلى ١٥ رقماً.",
  );
  const failure = t(
    "We couldn’t confirm receipt. Please call us or try again.",
    "تعذر تأكيد استلام الطلب. يرجى الاتصال بنا أو المحاولة مرة أخرى.",
  );
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!validate(data)) {
      setError(invalid);
      return;
    }
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(18000),
      });
      const result = await response.json();
      if (response.status === 201 && result.saved && result.id)
        setSaved(result.id);
      else if (response.status === 429)
        setError(
          t(
            "Too many requests. Wait ten minutes or call us.",
            "طلبات كثيرة. انتظر عشر دقائق أو اتصل بنا.",
          ),
        );
      else setError(response.status === 422 ? invalid : failure);
    } catch {
      setError(failure);
    } finally {
      setPending(false);
    }
  }
  const Heading = full ? "h1" : "h2";
  return (
    <section className="section contact" id="contact">
      <div>
        <Label n="05">{t("Contact Us", "تواصل معنا")}</Label>
        <Heading>
          {t(
            "Let’s Build Your Future in Saudi Arabia.",
            "لنبنِ مستقبلك في السعودية.",
          )}
        </Heading>
        <address>
          <span>
            <MapPin />
            {t("Jeddah, Saudi Arabia", "جدة، المملكة العربية السعودية")}
          </span>
          {phones.map((p) => (
            <a href={"tel:" + p.replaceAll(" ", "")} key={p}>
              <Phone />
              <bdi dir="ltr">{p}</bdi>
            </a>
          ))}
        </address>
      </div>
      {saved ? (
        <div className="sent" role="status">
          <Check size={40} />
          <h3>
            {t("Consultation request received.", "تم استلام طلب الاستشارة.")}
          </h3>
          <p>
            {t("Your reference", "رقم الطلب")} <bdi>{saved.slice(0, 8)}</bdi>
          </p>
          <button onClick={() => setSaved("")}>
            {t("Send another request", "إرسال طلب آخر")}
          </button>
        </div>
      ) : (
        <form onSubmit={send}>
          <h3 className="wide">
            {t("Request a Consultation", "اطلب استشارة")}
          </h3>
          <label>
            {t("Full Name", "الاسم الكامل")}
            <input
              name="name"
              autoComplete="name"
              maxLength={limits.name}
              required
            />
          </label>
          <label>
            {t("Email Address", "البريد الإلكتروني")}
            <input
              name="email"
              autoComplete="email"
              type="email"
              dir="ltr"
              maxLength={limits.email}
              required
            />
          </label>
          <label>
            {t("Phone Number", "رقم الهاتف")}
            <input
              name="phone"
              autoComplete="tel"
              type="tel"
              dir="ltr"
              maxLength={limits.phone}
              required
            />
          </label>
          <label>
            {t("Country", "الدولة")}
            <input
              name="country"
              autoComplete="country-name"
              maxLength={limits.country}
              required
            />
          </label>
          <label className="wide">
            {t("Service Required", "الخدمة المطلوبة")}
            <select ref={select} name="service" defaultValue="" required>
              <option value="" disabled>
                {t("Select a service", "اختر الخدمة")}
              </option>
              {services(ar).map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label className="wide">
            {t("Message", "الرسالة")}
            <textarea
              name="message"
              maxLength={limits.message}
              rows={3}
              required
            />
          </label>
          <input
            hidden
            tabIndex={-1}
            name="website"
            autoComplete="off"
            aria-hidden
          />
          {error && (
            <p className="form-error wide" role="alert">
              {error}
            </p>
          )}
          <button
            className="action light wide"
            type="submit"
            disabled={pending}
          >
            {pending
              ? t("Submitting…", "جارٍ الإرسال…")
              : t("Submit Request", "إرسال الطلب")}
            <ArrowUpRight size={19} />
          </button>
        </form>
      )}
    </section>
  );
}

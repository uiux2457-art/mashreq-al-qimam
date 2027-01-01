"use client";
import { useRef } from "react";
import { ArrowDown, MapPin, Play, X } from "lucide-react";
import { localize, type Locale } from "@/lib/site";
import { Button, Photo } from "./common";

function Film({ ar }: Locale) {
  const { t } = localize(ar);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const show = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
  };
  return (
    <>
      <button
        className="play flex items-center"
        aria-label={t("Play Build Your Future", "شاهد فيلم ابنِ مستقبلك")}
        onClick={show}
      >
        <span className="thumb">
          <Photo name="district" eager />
          <span>
            <Play size={16} fill="white" strokeWidth={0} />
          </span>
        </span>
        <span>
          {t("Build Your", "ابنِ")}
          <br />
          {t("Future.", "مستقبلك.")}
        </span>
      </button>
      <dialog
        ref={dialog}
        data-lenis-prevent=""
        className="film"
        aria-label={t("Build Your Future", "ابنِ مستقبلك")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => {
          if (video.current) {
            video.current.pause();
            video.current.currentTime = 0;
          }
        }}
      >
        <button
          className="circle"
          aria-label={t("Close video", "إغلاق الفيديو")}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <video
          controls
          playsInline
          preload="none"
          ref={video}
          poster="/images/kingdom.webp"
          src={ar ? "/future-ar.mp4" : "/future.mp4"}
        />
      </dialog>
    </>
  );
}
export default function Hero({ ar }: Locale) {
  const { t, url } = localize(ar);
  return (
    <div className="hero-stage">
      <link
        rel="preload"
        href="/images/riyadh.webp"
        as="image"
        fetchPriority="high"
      />
      <link rel="preload" href="/images/tower.webp" as="image" />
      <section className="hero">
        <div className="scene">
          <div className="sky" aria-hidden="true" />
          <div className="moving-city">
            <div className="city" aria-hidden="true" />
          </div>
          <h1 className="headline" dir="ltr">
            <span className="script">{t("Invest in", "استثمر في")}</span>{" "}
            {ar ? (
              <span className="arab-head" dir="rtl">
                <span className="word">المملكة</span>{" "}
                <span className="word">العربية السعودية</span>
              </span>
            ) : (
              <svg
                viewBox="0 0 1000 108"
                preserveAspectRatio="none"
                aria-label="SAUDI ARABIA"
                role="img"
              >
                <text
                  y="103"
                  x="42"
                  className="word"
                  textLength="396"
                  lengthAdjust="spacingAndGlyphs"
                >
                  SAUDI
                </text>
                <text
                  y="103"
                  x="541"
                  className="word"
                  textLength="416"
                  lengthAdjust="spacingAndGlyphs"
                >
                  ARABIA
                </text>
              </svg>
            )}
          </h1>
          <div className="tower-zoom" aria-hidden="true">
            <div className="tower">
              <svg width="0" height="0" className="absolute">
                <defs>
                  <clipPath id="kingdom" clipPathUnits="objectBoundingBox">
                    <path
                      transform="scale(.004761905 .001331558)"
                      clipRule="evenodd"
                      d="M13.5 20.5 23 17 24 19 178 19 180 16 181 18 190 20.5 191 177 191.5 751H11L12.5 171Z M36 45Q100 35 167 45C153 127 130 236 101 237C70 237 48 116 36 45Z"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div className="tower-crop" />
            </div>
          </div>
          <div className="foreground">
            <div className="near" />
          </div>
        </div>
        <div className="shade" />
        <div className="support">
          <Film ar={ar} />
          <p className="intro-copy">
            {t(
              "From company formation to investment licensing, we help entrepreneurs and international investors establish and grow their businesses in Saudi Arabia.",
              "من تأسيس الشركات إلى تراخيص الاستثمار، نساعد رواد الأعمال والمستثمرين الدوليين على تأسيس أعمالهم وتنميتها في المملكة العربية السعودية.",
            )}
          </p>
        </div>
        <div className="hero-foot-wrap">
          <div className="hero-foot">
            <a href="#about" className="scroll-down">
              <span className="circle">
                <ArrowDown size={20} strokeWidth={1.5} />
              </span>
              <span>{t("Scroll to explore", "مرر للاستكشاف")}</span>
            </a>
            <Button light href={url("/business-setup")}>
              {t("Start Your Business", "ابدأ مشروعك")}
            </Button>
            <span className="location">
              <MapPin size={17} strokeWidth={1.7} />
              {t("Riyadh, Saudi Arabia", "الرياض، السعودية")}
            </span>
          </div>
        </div>
        <div className="veil" />
      </section>
    </div>
  );
}

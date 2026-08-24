import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";

import ignitoLogo from "@/assets/ignito-logo.png";
import showreelVideo from "@/assets/iGNITO.mp4";
import talkingHeadVideo from "@/assets/Talking_Head.mp4";
import saasVideo from "@/assets/Saas_With_Sound_effects.mp4";
import commercialVideo from "@/assets/Iphone.mp4";
import thumbShowreel from "@/assets/thumb-showreel.jpg";
import thumbTalking from "@/assets/thumb-talking.jpg";
import thumbSaas from "@/assets/thumb-saas.jpg";
import thumbCommercial from "@/assets/thumb-commercial.jpg";


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

type Slot = {
  label: string;
  poster: string;
  /** Drop the published MP4 URL here when the video is ready. */
  src?: string;
};

const showreel: Slot = {
  label: "Showreel",
  poster: thumbShowreel,
  src: showreelVideo,
};

const clips: Slot[] = [
  { label: "Talking Head", poster: thumbTalking, src: talkingHeadVideo },
  { label: "SaaS Promo", poster: thumbSaas, src: saasVideo },
  { label: "Commercial", poster: thumbCommercial, src: commercialVideo },
];


function VideoSlot({
  slot,
  range,
  className,
  delay,
  featured,
}: {
  slot: Slot;
  range: [number, number];
  className?: string;
  delay: number;
  featured?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], range);

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-3xl border border-primary-foreground/15 [box-shadow:var(--shadow-tile)] ${className ?? ""}`}
    >
      {slot.src ? (
        <video
          src={slot.src}
          poster={slot.poster}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <motion.img
            src={slot.poster}
            alt={`${slot.label} preview`}
            loading="lazy"
            style={{ y }}
            className="h-[118%] w-full -translate-y-[8%] object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-lagoon/85 via-lagoon/20 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <span
              className={`grid place-items-center rounded-full bg-sunset text-sunset-foreground transition-transform duration-300 group-hover:scale-110 ${featured ? "size-16" : "size-11"
                }`}
            >
              <Play className={featured ? "size-6" : "size-4"} fill="currentColor" />
            </span>
          </div>
        </>
      )}
      <span className="pointer-events-none absolute bottom-3 left-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground/90">
        {slot.label}
      </span>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="w-full px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <motion.article
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="relative isolate overflow-hidden rounded-[2.5rem] [background:var(--gradient-services)] [box-shadow:var(--shadow-card)]"
        >
          {/* tropical silhouettes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 400"
            preserveAspectRatio="xMidYMax slice"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 w-full text-lagoon opacity-[0.13]"
          >
            <g fill="currentColor">
              <path d="M120 400V232c-26-14-52-8-70 6 18-30 46-40 70-32V178c-30-20-64-14-86 6 20-38 56-50 86-38V120c-8-24 6-44 22-52 12 12 16 34 8 52v26c30-12 66 0 86 38-22-20-56-26-86-6v28c24-8 52 2 70 32-18-14-44-20-70-6v168z" />
              <path d="M980 400V250c-22-12-44-6-60 6 16-26 40-34 60-28v-24c-26-18-56-12-74 6 18-32 48-42 74-32v-24c-6-20 6-38 18-44 10 10 14 28 6 44v24c26-10 56 0 74 32-18-18-48-24-74-6v24c20-6 44 2 60 28-16-12-38-18-60-6v150z" />
              <path d="M0 400c60-40 140-64 230-64s150 22 210 52c-40-58-120-96-210-96S60 330 0 372z" opacity=".7" />
              <path d="M1200 400c-70-46-170-72-280-64 60-40 190-46 280-14z" opacity=".7" />
            </g>
          </svg>
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sunset/25 blur-3xl" />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-14">
            {/* Left: brand lockup + showreel + 3 video slots */}
            <div className="grid min-w-0 gap-4 sm:gap-5">
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center gap-4"
              >
                <span className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-sunset/30 blur-2xl" />
                <img
                  src={ignitoLogo}
                  alt="Ignito"
                  width={660}
                  height={270}
                  className="relative h-12 w-auto drop-shadow-[0_0_22px_oklch(0.98_0_0_/_0.55)] sm:h-14"
                />
                <span className="h-px flex-1 bg-gradient-to-r from-primary-foreground/50 to-transparent" />
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-primary-foreground/70">
                  Reel 2026
                </span>
              </motion.div>
              <VideoSlot
                slot={showreel}
                range={[26, -26]}
                delay={0.05}
                featured
                className="aspect-video w-full"
              />

              <div className="grid grid-cols-3 gap-4 sm:gap-5">
                {clips.map((clip, i) => (
                  <VideoSlot
                    key={clip.label}
                    slot={clip}
                    range={[18 - i * 10, -18 + i * 10]}
                    delay={0.1 + i * 0.08}
                    className="aspect-[9/13]"
                  />
                ))}
              </div>
            </div>

            {/* Right: copy */}
            <div className="min-w-0">
              <motion.span
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center rounded-full border border-primary-foreground/25 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-primary-foreground/85"
              >
                Services
              </motion.span>
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2"
              >
                <h2 className="font-display text-5xl uppercase leading-[0.92] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
                  Premium
                  <br />
                  Editing
                </h2>
                <span className="whitespace-nowrap text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-sunset [text-shadow:0_0_16px_color-mix(in_oklab,var(--sunset)_55%,transparent)] sm:text-xs">
                  2+ Years of Experience
                </span>
              </motion.div>
              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85 sm:text-xl"
              >
                Elevate your brand's visual standard.
              </motion.p>
              <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
                <Link
                  to="/details"
                  className="group mt-9 inline-flex items-center gap-3 rounded-full bg-sunset px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-sunset-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2 focus-visible:ring-offset-lagoon"
                >
                  Learn More
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-12 flex items-center gap-4 border-t border-primary-foreground/20 pt-6"
              >
                <img
                  src={ignitoLogo}
                  alt="Ignito"
                  loading="lazy"
                  width={660}
                  height={270}
                  className="h-9 w-auto opacity-90 drop-shadow-[0_0_18px_oklch(0.98_0_0_/_0.45)]"
                />
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-primary-foreground/70">
                  Elevate your brand&rsquo;s visual standard
                </span>
              </motion.div>
            </div>

          </div>
        </motion.article>
      </div>
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Check, Clapperboard, Palette, Megaphone, Wand2, Mail, Instagram } from "lucide-react";

import ignitoLogo from "@/assets/ignito-logo.png";

export const Route = createFileRoute("/details")({
  head: () => ({
    meta: [
      { title: "Welcome to iGNITO | Premium Editing" },
      {
        name: "description",
        content:
          "iGNITO crafts high-impact motion graphics and short-form content for YouTube Shorts, Instagram Reels, and TikTok. Elevate your brand's visual standard.",
      },
      { property: "og:title", content: "Welcome to iGNITO | Premium Editing" },
      {
        property: "og:description",
        content: "iGNITO crafts high-impact motion graphics and short-form content. Elevate your brand's visual standard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DetailsPage,
});

const offerings = [
  {
    title: "Engaging Short-Form Video Editing",
    body: "Retention-first edits built for YouTube Shorts, Instagram Reels, and TikTok — hooks that stop the scroll and pacing that holds attention.",
    icon: Clapperboard,
  },
  {
    title: "Custom Motion Graphics & Text Animations",
    body: "Kinetic typography, seamless transitions, and animated brand elements tailored to your identity rather than a template.",
    icon: Wand2,
  },
  {
    title: "Commercial & Social Media Promos",
    body: "High-impact promos designed to launch products, build hype, and drive engagement across every platform you publish on.",
    icon: Megaphone,
  },
  {
    title: "Professional Color Correction",
    body: "Cinematic color grading, skin-tone protection, and platform-ready masters that make every frame feel polished.",
    icon: Palette,
  },
];

function DetailsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative isolate overflow-hidden [background:var(--gradient-services)]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sunset/25 blur-3xl" />
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/80 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" />
            Back
          </Link>
          <motion.img
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            src={ignitoLogo}
            alt="Ignito"
            width={660}
            height={270}
            className="mt-10 h-14 w-auto drop-shadow-[0_0_26px_oklch(0.98_0_0_/_0.55)] sm:h-16"
          />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-display text-5xl uppercase leading-[0.92] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl"
          >
            Premium Editing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg text-primary-foreground/85"
          >
            Elevate your brand&rsquo;s visual standard.
          </motion.p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] border border-border bg-card p-8 sm:p-12"
        >
          <h2 className="font-display text-3xl uppercase tracking-tight text-card-foreground sm:text-4xl">
            Welcome to iGNITO!
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              In today&rsquo;s fast-paced digital world, blending in is not an option. If you are looking to elevate your brand&rsquo;s visual standard and capture your audience&rsquo;s attention instantly, you are in the right place.
            </p>
            <p>
              I specialize in crafting high-impact motion graphics and engaging short-form content tailored for platforms like YouTube Shorts, Instagram Reels, and TikTok. From kinetic typography and seamless transitions to advanced compositing, I build visuals that make people stop scrolling.
            </p>
            <p>
              Utilizing industry-leading software like DaVinci Resolve, I bring a meticulous eye to every project. Whether it involves intricate Fusion node structures, professional color grading, or crisp audio syncing, I ensure your final product is polished to perfection.
            </p>
          </div>
        </motion.div>

        <h2 className="mt-20 font-display text-3xl uppercase tracking-tight text-foreground sm:text-4xl">
          What I Offer
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {offerings.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="rounded-3xl border border-border bg-card p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center rounded-full bg-sunset/15 p-2.5 text-sunset">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-bold text-card-foreground">{service.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-20 rounded-[2rem] [background:var(--gradient-services)] p-8 sm:p-12"
        >
          <h2 className="font-display text-3xl uppercase text-primary-foreground sm:text-4xl">
            Ready to elevate your content?
          </h2>
          <p className="mt-3 max-w-lg text-primary-foreground/85">
            Let&rsquo;s collaborate and bring your vision to life. Share your ideas and footage — you&rsquo;ll get a tailored plan and timeline within 24 hours.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="mailto:umraanshiraz00@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-sunset px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-sunset-foreground transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
            >
              <Mail className="size-4" />
              Email Me
            </a>
            <a
              href="https://www.instagram.com/_.ignito_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-[oklch(0.72_0.24_350)] bg-[oklch(0.16_0.03_300)] px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[oklch(0.9_0.12_350)] shadow-[0_0_18px_oklch(0.72_0.24_350/0.55),inset_0_0_14px_oklch(0.72_0.24_350/0.25)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_oklch(0.72_0.24_350/0.8),inset_0_0_18px_oklch(0.72_0.24_350/0.35)] sm:w-auto"
            >
              <Instagram className="size-4" />
              Instagram
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

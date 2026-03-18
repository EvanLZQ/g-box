import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import { Currency, pricing, formatMoney, toUSD } from "../../config/pricing";
import { SEO } from "../../components/seo/SEO";
import { HeroBox3D } from "../../components/three/HeroBox";
import { Reveal } from "../../components/ui/Reveal";
import { Card } from "../../components/ui/Card";
import { Section } from "../../components/ui/Section";
import { Marquee } from "../../components/ui/Marquee";

export function HomePage(props: { currency: Currency }) {
  const { t } = useTranslation();

  const starting = useMemo(() => {
    const cad = pricing.startingFromCAD;
    return props.currency === "CAD" ? cad : toUSD(cad);
  }, [props.currency]);

  return (
    <main>
      <SEO
        title="Golf Box"
        description="Portable, premium indoor golf experience. Moveable, customizable. Canada-first. EN/FR."
        path="/"
      />

      <section className="relative h-[86vh] min-h-[560px] w-full overflow-hidden">
        {/* Video background (replace src later) */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />

        {/* Transparent black filter */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Optional subtle vignette (luxury feel, still minimal) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_55%)]" />

        {/* Text block */}
        <div className="relative z-10 flex h-full items-center">
          <div className="container-x">
            <div className="max-w-3xl">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.9]">
                G-BOX
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-white/80">
                Portable, premium indoor golf experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* ambient gradients */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-60 left-10 h-[520px] w-[520px] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(255,255,255,0.12),transparent_55%)]" />
        </div>

        <div className="container-x py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left copy */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                  Canada & U.S. • EN / FR (fr-CA)
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95]">
                  {t("hero.headline")}
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                  {t("hero.subhead")}
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <NavLink
                    to="/contact"
                    className="group inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
                  >
                    {t("cta.emailUs")}
                    <span className="ml-2 opacity-70 group-hover:translate-x-0.5 transition">
                      →
                    </span>
                  </NavLink>

                  <NavLink
                    to="/models"
                    className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 transition"
                  >
                    {t("models.compareTitle")}
                  </NavLink>
                </div>
              </Reveal>

              {/* Price block */}
              <Reveal delay={0.28}>
                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/55">
                      {t("pricing.startingFrom")}
                    </div>
                    <div className="mt-2 text-3xl font-semibold tracking-tight">
                      {formatMoney(Math.round(starting), props.currency)}
                    </div>
                    <div className="mt-2 text-sm text-white/60">
                      {t(pricing.constraintsNoteKey)}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Positioning
                    </div>
                    <div className="mt-2 text-sm text-white/70">
                      Minimalist-luxury, portable entertainment. No setup time—only transportation
                      time.
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Tag text={t("features.portable")} />
                      <Tag text={t("features.custom")} />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right visual */}
            <div className="lg:col-span-6">
              <Reveal delay={0.12}>
                <HeroBox3D />
                <div className="mt-4 text-xs text-white/45">
                  3D placeholder — swap with real renders/videos later.
                </div>
              </Reveal>

              {/* Floating feature chips */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Chip title={t("features.cost")} />
                <Chip title={t("features.setup")} />
                <Chip title={t("features.custom")} />
              </div>
            </div>
          </div>
        </div>

        <Marquee text="GOLF BOX • PORTABLE • PREMIUM • CUSTOM •" />
      </section>

      {/* WHAT IS */}
      <Section title={t("sections.whatIsTitle")}>
        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          <Reveal>
            <Card className="p-8 lg:col-span-2">
              <p className="text-xl leading-relaxed text-white/75">{t("sections.whatIsBody")}</p>
              <div className="mt-8 hr-soft" />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <SpecPill title="Model A" value="H 4m × W 4m × D 8m" />
                <SpecPill title="Model B" value="H 3m × W 3m × D 5m" />
              </div>
              <p className="mt-4 text-sm text-white/55">{t("specs.note")}</p>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="p-8">
              <div className="text-xs uppercase tracking-[0.22em] text-white/55">Designed for</div>
              <div className="mt-4 grid gap-3">
                <MiniRow title={t("useCases.camping")} />
                <MiniRow title={t("useCases.clubs")} />
                <MiniRow title={t("useCases.private")} />
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/65">
                Customization and final pricing are handled by inquiry.
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* FEATURES (premium grid) */}
      <Section title={t("sections.featuresTitle")}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <FeatureCard title={t("features.cost")} index="01" />
          </Reveal>
          <Reveal delay={0.06}>
            <FeatureCard title={t("features.setup")} index="02" />
          </Reveal>
          <Reveal delay={0.12}>
            <FeatureCard title={t("features.portable")} index="03" />
          </Reveal>
          <Reveal delay={0.18}>
            <FeatureCard title={t("features.custom")} index="04" />
          </Reveal>
        </div>
      </Section>

      {/* MODELS CTA */}
      <Section title={t("sections.modelsTitle")}>
        <Reveal>
          <Card className="p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="text-2xl font-semibold tracking-tight">{t("models.subtitle")}</div>
                <p className="mt-3 text-white/65">
                  One comparison page, clean decision. Then email us for customization and delivery.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <NavLink
                  to="/models"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
                >
                  {t("models.compareTitle")}
                </NavLink>
                <NavLink
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 transition"
                >
                  {t("cta.emailUs")}
                </NavLink>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>

      {/* FINAL CTA */}
      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <motion.div
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 shadow-soft"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.28em] text-white/55">Inquiries</div>
                <div className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
                  Ready to place a Golf Box?
                </div>
                <p className="mt-4 max-w-2xl text-white/70">
                  Tell us your location, timeline, and which model you’re considering. We’ll reply
                  with options and a quote.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <NavLink
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
                  >
                    {t("cta.emailUs")}
                  </NavLink>
                  <NavLink
                    to="/customization"
                    className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 transition"
                  >
                    {t("nav.customization")}
                  </NavLink>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">
      {text}
    </span>
  );
}

function Chip({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
      {title}
    </div>
  );
}

function SpecPill({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5">
      <div className="text-xs uppercase tracking-[0.22em] text-white/55">{title}</div>
      <div className="mt-2 text-lg font-semibold">{value}</div>
    </div>
  );
}

function MiniRow({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
      <span>{title}</span>
      <span className="text-white/35">→</span>
    </div>
  );
}

function FeatureCard({ title, index }: { title: string; index: string }) {
  return (
    <Card className="group p-7 transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div className="text-xs uppercase tracking-[0.22em] text-white/45">{index}</div>
        <div className="h-10 w-10 rounded-2xl bg-white/10 ring-1 ring-white/10" />
      </div>
      <div className="mt-5 text-sm font-semibold">{title}</div>
      <p className="mt-2 text-sm text-white/65">
        Premium presentation now — replace with exact specs + real photos when ready.
      </p>
      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mt-4 text-xs text-white/45 group-hover:text-white/60 transition">
        Explore details →
      </div>
    </Card>
  );
}

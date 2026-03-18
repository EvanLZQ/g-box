import { useTranslation } from "react-i18next";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";
import { NavLink } from "react-router-dom";

export function CustomizationPage() {
  const { t } = useTranslation();
  const items = t("customization.items", { returnObjects: true }) as { title: string; desc: string }[];

  return (
    <main>
      <SEO
        title={t("customization.title")}
        description="Showcase Golf Box customization options: simulator, finishes, branding, and comfort upgrades."
        path="/customization"
      />

      <Section title={t("customization.title")} kicker={t("sections.customTitle")}>
        <Reveal>
          <Card className="p-7">
            <div className="max-w-3xl text-white/70">{t("customization.subtitle")}</div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {items.map((it, idx) => (
                <Reveal key={idx} delay={idx * 0.06}>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold">{it.title}</div>
                    <div className="mt-2 text-sm text-white/65">{it.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 text-sm text-white/60">{t("customization.note")}</div>

            <div className="mt-8">
              <NavLink
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
              >
                {t("cta.requestQuote")}
              </NavLink>
            </div>
          </Card>
        </Reveal>
      </Section>
    </main>
  );
}

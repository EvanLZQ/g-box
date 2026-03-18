import { useTranslation } from "react-i18next";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";
import { NavLink } from "react-router-dom";

export function UseCasesPage() {
  const { t } = useTranslation();

  const cases = [
    { key: "useCases.camping", desc: "Add a premium activity that travels with your seasonal demand." },
    { key: "useCases.clubs", desc: "Increase engagement and create a premium indoor experience year-round." },
    { key: "useCases.events", desc: "A portable activation piece for brand events and pop-ups." },
    { key: "useCases.private", desc: "Backyard-friendly footprint with luxury customization options." },
  ];

  return (
    <main>
      <SEO
        title={t("nav.useCases")}
        description="Use cases for Golf Box: camping areas, golf clubs, events, and private buyers."
        path="/use-cases"
      />

      <Section title={t("nav.useCases")} kicker={t("sections.useCasesTitle")}>
        <div className="grid gap-4 sm:grid-cols-2">
          {cases.map((c, idx) => (
            <Reveal key={c.key} delay={idx * 0.06}>
              <Card className="p-7">
                <div className="text-sm font-semibold">{t(c.key)}</div>
                <div className="mt-2 text-sm text-white/65">{c.desc}</div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <Card className="mt-10 p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-lg font-semibold">{t("cta.emailUs")}</div>
                <div className="mt-2 text-sm text-white/65">
                  Tell us your venue type, city, timeline, and preferred model.
                </div>
              </div>
              <NavLink
                to="/contact"
                className="inline-flex w-fit items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
              >
                {t("nav.contact")}
              </NavLink>
            </div>
          </Card>
        </Reveal>
      </Section>
    </main>
  );
}

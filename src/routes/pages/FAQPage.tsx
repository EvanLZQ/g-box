import { useTranslation } from "react-i18next";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";

export function FAQPage() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as { q: string; a: string }[];

  return (
    <main>
      <SEO
        title={t("faq.title")}
        description="Frequently asked questions about Golf Box: deployment, customization, and shipping."
        path="/faq"
      />

      <Section title={t("faq.title")} kicker={t("nav.faq")}>
        <div className="grid gap-4">
          {items.map((it, idx) => (
            <Reveal key={idx} delay={idx * 0.06}>
              <Card className="p-7">
                <div className="text-sm font-semibold">{it.q}</div>
                <div className="mt-2 text-sm text-white/65">{it.a}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </main>
  );
}

import { useTranslation } from "react-i18next";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";

export function GalleryPage() {
  const { t } = useTranslation();

  return (
    <main>
      <SEO
        title={t("gallery.title")}
        description="Gallery for Golf Box: photos, videos, dimension diagrams, and specs."
        path="/gallery"
      />

      <Section title={t("gallery.title")} kicker={t("nav.gallery")}>
        <Reveal>
          <Card className="p-7">
            <div className="text-white/70">{t("gallery.subtitle")}</div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-3xl border border-white/10 bg-white/5 overflow-hidden"
                >
                  <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.14),transparent_55%)]" />
                </div>
              ))}
            </div>

            <div className="mt-6 text-sm text-white/55">
              Tip: place images in <code className="text-white/75">public/gallery</code> and replace these placeholders.
            </div>
          </Card>
        </Reveal>
      </Section>
    </main>
  );
}

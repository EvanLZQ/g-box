import { useTranslation } from "react-i18next";
import { Currency, pricing, formatMoney, toUSD } from "../../config/pricing";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";
import { NavLink } from "react-router-dom";

export function ModelsPage(props: { currency: Currency }) {
  const { t } = useTranslation();
  const starting =
    props.currency === "CAD"
      ? pricing.startingFromCAD
      : toUSD(pricing.startingFromCAD);

  const table = t("models.table", { returnObjects: true }) as {
    header: string[];
    rows: string[][];
  };

  return (
    <main>
      <SEO
        title={t("models.title")}
        description="Compare the two Golf Box sizes: 4×4×8 and 3×3×5. Choose the footprint; customize the interior."
        path="/models"
      />

      <Section title={t("models.title")} kicker={t("models.compareTitle")}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
            <Card className="p-7 lg:col-span-2">
              <div className="text-white/70">{t("models.subtitle")}</div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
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

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <ModelCard
                  title={t("models.cardA")}
                  badge={t("models.bestForA")}
                  dims="H 4m × W 4m × D 8m"
                />
                <ModelCard
                  title={t("models.cardB")}
                  badge={t("models.bestForB")}
                  dims="H 3m × W 3m × D 5m"
                />
              </div>
            </Card>

            <Card className="p-7">
              <div className="text-sm font-semibold">{t("cta.requestQuote")}</div>
              <p className="mt-2 text-sm text-white/65">
                We show options and examples here. For customization and final price, email us.
              </p>
              <NavLink
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
              >
                {t("nav.contact")}
              </NavLink>
            </Card>
          </div>
        </Reveal>

        <div className="mt-10" />

        <Reveal>
          <Card className="p-7 overflow-hidden">
            <div className="text-lg font-semibold">{t("models.compareTitle")}</div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-[720px] w-full text-left text-sm">
                <thead className="text-white/75">
                  <tr>
                    {table.header.map((h, idx) => (
                      <th key={idx} className="py-3 px-4 border-b border-white/10 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-white/70">
                  {table.rows.map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      {row.map((cell, j) => (
                        <td key={j} className="py-3 px-4 border-b border-white/10">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Reveal>
      </Section>
    </main>
  );
}

function ModelCard(props: { title: string; badge: string; dims: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm font-semibold">{props.title}</div>
        <div className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">
          {props.badge}
        </div>
      </div>
      <div className="mt-3 text-white/65">{props.dims}</div>
      <div className="mt-4 text-sm text-white/60">
        Add capacity, recommended simulator setups, and interior layouts once ready.
      </div>
    </div>
  );
}

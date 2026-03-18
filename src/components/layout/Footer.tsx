import { useTranslation } from "react-i18next";
import { site } from "../../config/site";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-lg font-semibold tracking-tight">{site.name}</div>
            <div className="mt-2 text-white/60">{t("footer.tagline")}</div>
            <div className="mt-4 text-sm text-white/55">
              <a className="hover:text-white" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            </div>
          </div>

          <div className="text-sm text-white/55">
            <div>{t("footer.legalSoon")}</div>
            <div className="mt-2 text-white/35">© {new Date().getFullYear()} {site.name}</div>
          </div>
        </div>

        <div className="mt-10 hr-soft" />
      </div>
    </footer>
  );
}

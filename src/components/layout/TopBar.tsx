import { useTranslation } from "react-i18next";
import { Currency } from "../../config/pricing";
import { site } from "../../config/site";
import { cn } from "../../lib/cn";

export function TopBar(props: {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
}) {
  const { i18n } = useTranslation();

  const setLang = (lng: string) => i18n.changeLanguage(lng);

  return (
    <div className="border-b border-white/10 bg-ink-950/75 backdrop-blur">
      <div className="container-x flex h-12 items-center justify-between text-sm text-white/75">
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">{site.name}</span>
          <span className="hidden sm:inline text-white/35">•</span>
          <span className="hidden sm:inline">Canada & U.S.</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5">
            <button
              className={cn(
                "px-2.5 py-1 rounded-full transition",
                props.currency === "CAD" ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
              )}
              onClick={() => props.onCurrencyChange("CAD")}
              aria-label="Switch currency to CAD"
            >
              CAD
            </button>
            <button
              className={cn(
                "px-2.5 py-1 rounded-full transition",
                props.currency === "USD" ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
              )}
              onClick={() => props.onCurrencyChange("USD")}
              aria-label="Switch currency to USD"
            >
              USD
            </button>
          </div>

          <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5">
            <button
              className={cn(
                "px-2.5 py-1 rounded-full transition",
                i18n.language === "en" ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
              )}
              onClick={() => setLang("en")}
              aria-label="Switch language to English"
            >
              EN
            </button>
            <button
              className={cn(
                "px-2.5 py-1 rounded-full transition",
                i18n.language === "fr-CA" ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
              )}
              onClick={() => setLang("fr-CA")}
              aria-label="Switch language to French (Canada)"
            >
              FR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/cn";

const linkBase =
  "relative px-3 py-2 rounded-full text-sm transition outline-none focus:ring-2 focus:ring-white/20";

export function Nav() {
  const { t } = useTranslation();

  const items = [
    { to: "/", label: t("nav.home") },
    { to: "/models", label: t("nav.models") },
    { to: "/customization", label: t("nav.customization") },
    { to: "/use-cases", label: t("nav.useCases") },
    { to: "/gallery", label: t("nav.gallery") },
    { to: "/faq", label: t("nav.faq") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/65 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10 shadow-soft" />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-white">Golf Box</div>
            <div className="text-xs text-white/55">Portable indoor golf</div>
          </div>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                cn(
                  linkBase,
                  isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/5"
                )
              }
            >
              {it.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/contact"
          className="hidden sm:inline-flex rounded-full bg-white text-ink-950 px-4 py-2 text-sm font-semibold shadow-lift hover:opacity-95 transition"
        >
          {t("cta.emailUs")}
        </NavLink>

        <MobileMenu items={items} />
      </div>
    </header>
  );
}

function MobileMenu({ items }: { items: { to: string; label: string }[] }) {
  return (
    <details className="lg:hidden">
      <summary className="list-none cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10">
        Menu
      </summary>
      <div className="absolute right-5 mt-3 w-[min(92vw,340px)] rounded-2xl border border-white/10 bg-ink-900/95 backdrop-blur shadow-soft p-2">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              cn(
                "block rounded-xl px-3 py-2 text-sm transition",
                isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/5"
              )
            }
          >
            {it.label}
          </NavLink>
        ))}
      </div>
    </details>
  );
}

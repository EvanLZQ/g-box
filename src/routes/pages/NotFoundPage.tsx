import { NavLink } from "react-router-dom";
import { SEO } from "../../components/seo/SEO";

export function NotFoundPage() {
  return (
    <main className="container-x py-20">
      <SEO title="Not found" description="Page not found." path="/404" />
      <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
        <div className="text-2xl font-semibold">404</div>
        <div className="mt-2 text-white/70">This page doesn’t exist.</div>
        <NavLink
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition"
        >
          Back home
        </NavLink>
      </div>
    </main>
  );
}

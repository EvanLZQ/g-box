import { FormEvent, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { SEO } from "../../components/seo/SEO";
import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Reveal } from "../../components/ui/Reveal";
import { site } from "../../config/site";

type Status = "idle" | "sending" | "ready";

export function ContactPage() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subject = useMemo(() => `Golf Box inquiry`, []);
  const body = useMemo(() => {
    const lines = [
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      ``,
      `Message:`,
      `${message || "-"}`,
    ];
    return lines.join("\n");
  }, [name, email, message]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    // If you later add an endpoint (Formspree/Resend/backend), we'll POST JSON.
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, source: "golf-box.ca" }),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("ready");
        return;
      } catch {
        // fall back to mailto
      }
    }

    const mailto = `mailto:${encodeURIComponent(site.contactEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus("ready");
  }

  return (
    <main>
      <SEO
        title={t("contact.title")}
        description="Email Golf Box for inquiries, pricing, delivery, and customization options."
        path="/contact"
      />

      <Section title={t("contact.title")} kicker={t("cta.emailUs")}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
            <Card className="p-7 lg:col-span-2">
              <div className="text-white/70">{t("contact.subtitle")}</div>

              <form onSubmit={onSubmit} className="mt-8 grid gap-4">
                <Field
                  label={t("contact.form.name")}
                  value={name}
                  onChange={setName}
                  placeholder="Evan / John Doe"
                />
                <Field
                  label={t("contact.form.email")}
                  value={email}
                  onChange={setEmail}
                  placeholder="name@email.com"
                  type="email"
                  required
                />
                <Field
                  label={t("contact.form.message")}
                  value={message}
                  onChange={setMessage}
                  placeholder="Location, timeline, model (4×4×8 or 3×3×5), and any customization needs."
                  textarea
                  required
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift hover:opacity-95 transition disabled:opacity-60"
                >
                  {t("contact.form.send")}
                </button>

                {status === "ready" && (
                  <div className="text-sm text-white/70">
                    {t("contact.success")} <span className="text-white/45">{t("contact.fallback")}</span>
                  </div>
                )}
              </form>
            </Card>

            <Card className="p-7">
              <div className="text-sm font-semibold">Direct email</div>
              <a className="mt-2 block text-sm text-white/70 hover:text-white" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>

              <div className="mt-6 text-sm text-white/65">
                Tip: once you create a business email, update <code className="text-white/75">src/config/site.ts</code>.
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/65">
                Add legal pages later (Privacy / Terms / Cookies) once your policies are ready.
              </div>
            </Card>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <div className="text-sm text-white/70">{props.label}</div>
      {props.textarea ? (
        <textarea
          className="min-h-[140px] rounded-2xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-white/15"
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          placeholder={props.placeholder}
          required={props.required}
        />
      ) : (
        <input
          className="h-12 rounded-2xl border border-white/10 bg-ink-900/60 px-4 text-sm text-white outline-none focus:ring-2 focus:ring-white/15"
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          placeholder={props.placeholder}
          type={props.type ?? "text"}
          required={props.required}
        />
      )}
    </label>
  );
}

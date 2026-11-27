"use client";

import { useActionState, useRef } from "react";
import { sendQuote, type QuoteState } from "@/app/actions/quote";
import type { Dict, Locale } from "@/i18n";
import { site, whatsappLink } from "@/config/site";

type Option = { slug: string; name: string };

// Quote form: heading and phone on one side, the fields on the other.
export function QuoteForm({
  lang,
  t,
  options,
  initialProduct = "",
}: {
  lang: Locale;
  t: Dict["quote"];
  options: Option[];
  initialProduct?: string;
}) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(sendQuote, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  const waMessage = () => {
    const f = formRef.current;
    if (!f) return "";
    const fd = new FormData(f);
    const prod = options.find((o) => o.slug === fd.get("product"))?.name ?? fd.get("product");
    return [
      `Quote request – Veenus Engineering Works`,
      `${t.name}: ${fd.get("name") ?? ""}`,
      `${t.product}: ${prod ?? ""}`,
      `${t.quantity}: ${fd.get("quantity") ?? ""}`,
      `${t.place}: ${fd.get("place") ?? ""}`,
      `${fd.get("message") ?? ""}`,
    ].join("\n");
  };

  const v = state.values ?? {};
  const err = state.status === "invalid" ? state.fields ?? {} : {};

  return (
    <div className="quote" id="quote">
      <div className="quote-left">
        <h2 className="display quote-heading">{t.heading}</h2>
        <div className="quote-meta">
          <p className="quote-lead">{t.lead}</p>
          <a href={`tel:${site.phoneE164}`} className="quote-phone">{site.phoneDisplay}</a>
          <p className="quote-lead">{site.hours[lang]}</p>
        </div>
      </div>
      <div className="quote-right">
        {state.status === "ok" ? (
          <p className="quote-done lead" role="status">{t.success}</p>
        ) : (
          <form
            ref={formRef}
            action={action}
            className="quote-form"
            noValidate
            // Remount with the returned values so every field (selects included) keeps what was typed
            key={JSON.stringify(state.values ?? {})}
          >
            <input type="hidden" name="lang" value={lang} />
            <div className="hp" aria-hidden="true">
              <label>
                Website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <label className="field">
              <span className="sr-only">{t.name}</span>
              <input name="name" required autoComplete="name" defaultValue={v.name} placeholder={t.name} aria-invalid={!!err.name} />
              {err.name && <span className="field-err">{t.errors.name}</span>}
            </label>
            <label className="field">
              <span className="sr-only">{t.phone}</span>
              <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} placeholder={t.phone} aria-invalid={!!err.phone} />
              {err.phone && <span className="field-err">{t.errors.phone}</span>}
            </label>
            <label className="field">
              <span className="sr-only">{t.product}</span>
              <select name="product" required defaultValue={v.product ?? initialProduct} aria-invalid={!!err.product}>
                <option value="" disabled>{t.productPlaceholder}</option>
                {options.map((o) => (
                  <option key={o.slug} value={o.slug}>{o.name}</option>
                ))}
                <option value="other">{t.other}</option>
              </select>
              {err.product && <span className="field-err">{t.errors.product}</span>}
            </label>
            <div className="field-row">
              <label className="field">
                <span className="sr-only">{t.quantity}</span>
                <input name="quantity" defaultValue={v.quantity} placeholder={t.quantity} />
              </label>
              <label className="field">
                <span className="sr-only">{t.place}</span>
                <input name="place" autoComplete="address-level2" defaultValue={v.place} placeholder={t.place} />
              </label>
            </div>
            <label className="field">
              <span className="sr-only">{t.message}</span>
              <textarea name="message" rows={2} defaultValue={v.message} placeholder={t.message} />
            </label>

            <button type="submit" className="quote-submit" disabled={pending}>
              {pending ? t.sending : t.submit}
            </button>

            {state.status === "error" && (
              <p className="quote-error" role="alert">
                {t.error}{" "}
                <a
                  className="link font-medium"
                  href={whatsappLink("")}
                  onClick={(e) => {
                    e.currentTarget.href = whatsappLink(waMessage());
                  }}
                  target="_blank"
                  rel="noopener"
                >
                  {t.whatsappInstead}
                </a>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

"use client";

import { useActionState, useEffect, useRef, type FormEvent } from "react";
import { NewTabHint } from "./NewTabHint";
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

  // Mirrors the server rules in app/actions/quote.ts, used only to clear an error once it is fixed.
  const isFixed = (name: string, value: string) => {
    const x = value.trim();
    if (name === "name") return x.length >= 2;
    if (name === "phone") return /^[6-9]\d{9}$/.test(x.replace(/[\s()-]/g, "").replace(/^(\+91|0)/, ""));
    if (name === "product") return x.length > 0;
    return true;
  };
  const clearFixedError = (e: FormEvent<HTMLFormElement>) => {
    const el = e.target as HTMLInputElement;
    if (el.getAttribute("aria-invalid") !== "true" || !isFixed(el.name, el.value)) return;
    el.setAttribute("aria-invalid", "false");
    const id = el.getAttribute("aria-describedby");
    if (id) document.getElementById(id)?.setAttribute("hidden", "");
    el.removeAttribute("aria-describedby");
  };

  const v = state.values ?? {};
  const err = state.status === "invalid" ? state.fields ?? {} : {};

  // After a failed submit the form remounts; put focus on the first field that needs fixing
  // so keyboard and screen-reader users land on the problem instead of the top of the page.
  useEffect(() => {
    if (state.status !== "invalid") return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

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
            onInput={clearFixedError}
            onChange={clearFixedError}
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
              <span className="field-label">{t.name}</span>
              <input name="name" required autoComplete="name" defaultValue={v.name} aria-invalid={!!err.name} aria-describedby={err.name ? "err-name" : undefined} />
              {err.name && <span id="err-name" className="field-err">{t.errors.name}</span>}
            </label>
            <label className="field">
              <span className="field-label">{t.phone}</span>
              <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} aria-invalid={!!err.phone} aria-describedby={err.phone ? "err-phone" : undefined} />
              {err.phone && <span id="err-phone" className="field-err">{t.errors.phone}</span>}
            </label>
            <label className="field">
              <span className="field-label">{t.product}</span>
              <select name="product" required defaultValue={v.product ?? initialProduct} aria-invalid={!!err.product} aria-describedby={err.product ? "err-product" : undefined}>
                <option value="" disabled>{t.productPlaceholder}</option>
                {options.map((o) => (
                  <option key={o.slug} value={o.slug}>{o.name}</option>
                ))}
                <option value="other">{t.other}</option>
              </select>
              {err.product && <span id="err-product" className="field-err">{t.errors.product}</span>}
            </label>
            <div className="field-row">
              <label className="field">
                <span className="field-label">{t.quantity}</span>
                <input name="quantity" defaultValue={v.quantity} />
              </label>
              <label className="field">
                <span className="field-label">{t.place}</span>
                <input name="place" autoComplete="address-level2" defaultValue={v.place} />
              </label>
            </div>
            <label className="field">
              <span className="field-label">{t.message}</span>
              <textarea name="message" rows={2} defaultValue={v.message} />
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
                  <NewTabHint lang={lang} />
                </a>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

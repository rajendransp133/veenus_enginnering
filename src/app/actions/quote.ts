"use server";

import { z } from "zod";
import { Resend } from "resend";
import { site } from "@/config/site";
import { getProduct } from "@/data/products";

export type QuoteState = {
  status: "idle" | "ok" | "error" | "invalid";
  fields?: Partial<Record<"name" | "phone" | "product", true>>;
  /** Echoed back so the form keeps what was typed when sending fails */
  values?: Record<string, string>;
};

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s()-]/g, "").replace(/^(\+91|0)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/)),
  product: z.string().trim().min(1).max(80),
  quantity: z.string().trim().max(80).optional().default(""),
  place: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  lang: z.enum(["en", "ta"]).default("en"),
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: real people never fill this hidden field
  if (formData.get("company_website")) return { status: "ok" };

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([k, v]) => !k.startsWith("$") && typeof v === "string"),
  ) as Record<string, string>;
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fields: QuoteState["fields"] = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0];
      if (k === "name" || k === "phone" || k === "product") fields[k] = true;
    }
    return { status: "invalid", fields, values: raw };
  }

  const d = parsed.data;
  const productName = getProduct(d.product)?.name.en ?? d.product;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL || site.email;
  const from = process.env.QUOTE_FROM_EMAIL || "Veenus Website <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Phone", `+91 ${d.phone}`],
    ["Product", productName],
    ["Quantity", d.quantity || "—"],
    ["Delivery place", d.place || "—"],
    ["Message", d.message || "—"],
    ["Site language", d.lang === "ta" ? "Tamil" : "English"],
  ];

  const subject = `Quote request: ${productName} — ${d.name}`;

  // No Resend key: relay through FormSubmit (no signup; the first enquiry
  // triggers a one-time activation email to the recipient).
  if (!apiKey) return sendViaFormSubmit(to, subject, rows, raw);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>`,
    });
    if (error) {
      console.error("[quote] Resend error", error);
      return { status: "error", values: raw };
    }
    return { status: "ok" };
  } catch (err) {
    console.error("[quote] send failed", err);
    return { status: "error", values: raw };
  }
}

/**
 * Free relay via https://formsubmit.co — used when RESEND_API_KEY is not set.
 * FormSubmit checks where a submission comes from, so we send the site's own
 * address as the Referer/Origin. The very first submission to a new address
 * returns "needs activation" and emails the recipient a confirmation link;
 * once that link is clicked, enquiries are delivered.
 */
async function sendViaFormSubmit(
  to: string,
  subject: string,
  rows: [string, string][],
  raw: Record<string, string>,
): Promise<QuoteState> {
  const origin = (process.env.QUOTE_SITE_ORIGIN || site.url).replace(/\/$/, "");
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...Object.fromEntries(rows),
      }),
      cache: "no-store",
    });
    const body = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (res.ok && String(body.success) === "true") return { status: "ok" };
    console.error(`[quote] FormSubmit did not deliver (HTTP ${res.status}):`, body.message ?? body);
    if (/activat/i.test(body.message ?? "")) {
      console.error(`[quote] Check ${to} for the FormSubmit activation email and click the link, then send again.`);
    }
    return { status: "error", values: raw };
  } catch (err) {
    console.error("[quote] FormSubmit request failed", err);
    return { status: "error", values: raw };
  }
}

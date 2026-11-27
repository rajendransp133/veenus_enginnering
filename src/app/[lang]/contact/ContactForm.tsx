"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { QuoteForm } from "@/components/QuoteForm";

// Pre-selects the product when arriving from "Ask for this pole" links.
export function ContactForm(props: Omit<ComponentProps<typeof QuoteForm>, "initialProduct">) {
  const product = useSearchParams().get("product") ?? "";
  const valid = props.options.some((o) => o.slug === product);
  return <QuoteForm {...props} initialProduct={valid ? product : ""} key={product} />;
}

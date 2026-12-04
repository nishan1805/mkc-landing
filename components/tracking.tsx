"use client";

import Script from "next/script";
import { useEffect } from "react";

const ga = process.env.NEXT_PUBLIC_GA_ID;
const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const sendTo = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO;
const tagId = ga || ads;
const marker = "mkc-lead-pending";
let pending = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function initialise() {
  if (window.gtag) return;
  window.dataLayer ??= [];
  window.gtag = function () {
    // gtag's snippet pushes the arguments object onto dataLayer.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  if (ga) window.gtag("config", ga);
  if (ads) window.gtag("config", ads);
}

export function recordLead() {
  pending = true;
  try {
    sessionStorage.setItem(marker, "1");
  } catch {
    // Fall back to the in-memory flag if sessionStorage is blocked.
  }
}

export function GoogleTag() {
  useEffect(() => {
    if (tagId) initialise();
  }, []);

  return tagId ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`} strategy="afterInteractive" /> : null;
}

export function LeadConversion() {
  useEffect(() => {
    let submitted = pending;
    pending = false;
    try {
      submitted ||= sessionStorage.getItem(marker) === "1";
      sessionStorage.removeItem(marker);
    } catch {
      // pending was already cleared above.
    }

    if (!submitted || !tagId) return;
    initialise();
    if (ads && sendTo) window.gtag?.("event", "conversion", { send_to: sendTo });
    if (ga) window.gtag?.("event", "generate_lead", { send_to: ga });
  }, []);

  return null;
}

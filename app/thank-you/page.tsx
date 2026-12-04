import type { Metadata } from "next";
import Link from "next/link";
import { ContactList } from "../../components/shared";
import { LeadConversion } from "../../components/tracking";

export const metadata: Metadata = {
  title: "Thank you | Major Kalshi Classes",
  robots: { index: false },
};

export default function ThankYou() {
  return (
    <main className="section tinted thank-you">
      <LeadConversion />
      <div className="container">
        <div className="thank-you-panel">
          <svg className="thank-you-art" width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
            <circle cx="56" cy="56" r="54" fill="#e6f7f1" />
            <rect x="22" y="35" width="61" height="43" rx="7" fill="white" stroke="#003d2e" strokeWidth="2.5" />
            <path d="m25 40 23 17a7 7 0 0 0 9 0l23-17" fill="none" stroke="#003d2e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="80" cy="73" r="17" fill="#00804a" stroke="#e6f7f1" strokeWidth="3" />
            <path d="m73 73 5 5 9-10" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1>Thank you!</h1>
          <p className="subtitle">Our team will contact you on WhatsApp or by phone.</p>
          <ContactList />
          <Link className="button" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  );
}

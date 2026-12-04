import Image from "next/image";
import type { ReactNode } from "react";
import { contacts } from "../lib/content";

export function Icon({ name, size }: { name: string; size: number }) {
  return <Image src={`/assets/icon-${name}.svg`} alt="" width={size} height={size} />;
}

export function Photo({ name, sizes, eager = false }: { name: string; sizes: string; eager?: boolean }) {
  return <Image src={`/assets/${name}.webp`} alt="" fill sizes={sizes} preload={eager} className="photo" />;
}

export function Heading({ eyebrow, title, accent, subtitle }: { eyebrow: ReactNode; title: string; accent: string; subtitle?: string }) {
  return <div className="heading"><p className="eyebrow">{eyebrow}</p><h2>{title} <span>{accent}</span></h2>{subtitle && <p className="subtitle">{subtitle}</p>}</div>;
}

export function ContactList() {
  return <ul className="contacts">
    {contacts.map(([icon, label, href]) => <li key={icon}><Icon name={icon} size={24} />{href ? <a href={href}>{label}</a> : <span>{label}</span>}</li>)}
  </ul>;
}

export function BadgeLink({ href, label }: { href: string; label: ReactNode }) {
  return <a href={href} className="media-link"><span className="sr-only">Watch </span>{label}<Image src="/assets/icon-youtube-badge.svg" width={24} height={17} alt="" /></a>;
}

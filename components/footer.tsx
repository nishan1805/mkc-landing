import Image from "next/image";
import Link from "next/link";
import { links } from "../lib/content";
import { Icon } from "./shared";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link className="footer-logo" href="/">
          <Image src="/assets/logo-footer.webp" alt="" width={75} height={37} />
          <span>MAJOR KALSHI<br />CLASSES</span>
        </Link>
        <div className="footer-columns">
          <div>
            <h2>India&apos;s No.1 Institute</h2>
            <p>Major Kalshi Classes (MKC) is a trusted defence coaching institute in India, with 18+ years of excellence, 500+ expert mentors, and a strong record of defence selections. Based in Prayagraj, MKC is committed to providing quality education and holistic training.</p>
          </div>
          <div className="social">
            <h2>Find Us On Social Media</h2>
            <ul>{Object.entries(links.socials).map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Image src={`/assets/social-${label.toLowerCase()}.svg`} alt="" width={20} height={20} /></a></li>
            ))}</ul>
          </div>
        </div>
        <div className="footer-meta">
          <span>Major Kalshi Classes · Prayagraj</span>
          <a href={links.website} target="_blank" rel="noopener noreferrer"><Icon name="world" size={16} />Visit Official website</a>
        </div>
        <div className="footer-bottom">
          <Image src="/assets/footer-divider.svg" alt="" width={1200} height={1} />
          <p>© 2026 MKC. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

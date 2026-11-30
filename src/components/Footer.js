import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <Link className="footer-brand" href="/#home">
        {siteConfig.companyName}
      </Link>
      <p>Tamarind Seed Processing &amp; Supply</p>
      <span>
        © {year} {siteConfig.companyName} · {siteConfig.location}
      </span>
    </footer>
  );
}

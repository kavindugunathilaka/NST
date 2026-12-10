import Link from "next/link";

export const navLinks = [
  { href: "/fleet", label: "Fleet" },
  { href: "/#services", label: "Services" },
  { href: "/tours", label: "Tours" },
  { href: "/list-your-vehicle", label: "List your vehicle" },
  { href: "/driver-connect", label: "Drive with us" },
  { href: "/faq", label: "FAQ" },
];

export function Nav() {
  return (
    <nav aria-label="Main">
      <div className="wrap">
        <Link className="logo" href="/"><b>NS</b> Travel &amp; Tourism</Link>
        <div className="links">
          {navLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </div>
        <Link className="btn" href="/#book">Book on WhatsApp</Link>
      </div>
    </nav>
  );
}

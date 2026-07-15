import Link from "next/link";
import { Building2, Mail } from "lucide-react";

const groups = [
  ["Tenants", "Match score", "Saved homes", "Rental readiness", "Neighborhood guides"],
  ["Landlords", "List a residence", "Screen applicants", "Lease workflow", "Owner standards"],
  ["Company", "About", "Trust center", "Careers", "Contact"]
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-porcelain">
      <div className="container-shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bronze">
                <Building2 size={21} />
              </span>
              <span className="text-lg font-semibold">Hearthlane</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-stone">
              Premium tenant-landlord matching for homes where expectations, communication, and standards are aligned before the first tour.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {groups.map(([title, ...links]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold">{title}</h3>
                <div className="mt-4 grid gap-3">
                  {links.map((link) => (
                    <Link key={link} href="/" className="text-sm text-stone hover:text-bronzeDark">
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-ink/10 pt-6 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hearthlane Housing Exchange</p>
          <div className="flex gap-4">
            <Mail size={18} />
            <span className="text-xs font-semibold">IG</span>
            <span className="text-xs font-semibold">IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

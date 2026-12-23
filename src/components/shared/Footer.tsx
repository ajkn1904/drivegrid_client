import Link from "next/link";
import {
  Car,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Vehicles", href: "/vehicles" },
  { label: "Cars", href: "/vehicles?type=CAR" },
  { label: "Bikes", href: "/vehicles?type=BIKE" },
  { label: "About Us", href: "/about" },
];

const ACCOUNT_LINKS = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/register" },
  { label: "Dashboard", href: "/dashboard" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anika-jumana-khanam/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/ajkn1904",
    icon: Github,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801521228030",
    icon: MessageCircle,
  },
  {
    label: "Portfolio",
    href: "https://anika-portfolio-kappa.vercel.app/",
    icon: Globe,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-slate-950 text-slate-50 print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Car className="size-4" />
              </span>
              <span className="text-lg text-white">
                Drive<span className="text-blue-400">Grid</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              Verified car and bike rentals across Bangladesh with conflict-free date
              booking, role-based dashboards, and server-verified SSLCommerz checkout.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex size-9 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Account */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Support &amp; Account
            </h3>
            <ul className="space-y-2.5 text-sm">
              {ACCOUNT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href="tel:+8801521228030"
                  className="inline-flex items-center gap-2 transition-colors hover:text-blue-400"
                >
                  <Phone className="size-4 shrink-0 text-blue-400" />
                  +8801521228030
                </a>
              </li>
              <li>
                <a
                  href="mailto:anika.nishat06@gmail.com"
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-blue-400"
                >
                  <Mail className="size-4 shrink-0 text-blue-400" />
                  anika.nishat06@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-blue-400" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="text-xs text-slate-400">
                Mon–Fri: 10AM–7PM &middot; Sat–Sun: 10AM–5PM (BDT)
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} DriveGrid. Built by Anika Jumana Khanam
            Nishat.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-blue-400" />
            Verified SSLCommerz Payments &middot; Conflict-Free Booking
          </p>
        </div>
      </div>
    </footer>
  );
}

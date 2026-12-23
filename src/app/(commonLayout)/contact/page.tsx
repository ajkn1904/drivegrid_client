import Image from "next/image";
import {
  Clock,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import PageBanner from "@/src/components/shared/PageBanner";
import ContactForm from "@/src/components/modules/home/ContactForm";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/src/components/shared/MotionPrimitives";
import { Button } from "@/src/components/ui/button";

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+8801521228030",
    subtitle: "Mon–Sun, 9AM–9PM (BDT)",
    href: "tel:+8801521228030",
    external: false,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "anika.nishat06@gmail.com",
    subtitle: "Response within 24 hours",
    href: "mailto:anika.nishat06@gmail.com",
    external: false,
  },
  {
    icon: Globe,
    title: "Portfolio",
    value: "Anika Jumana Khanam Nishat",
    subtitle: "Personal Portfolio Website",
    href: "https://anika-jumana-khanam-portfolio.vercel.app/",
    external: true,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon–Fri: 10AM – 7PM",
    subtitle: "Sat–Sun: 10AM – 5PM (BDT)",
    href: null,
    external: false,
  },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/anika-jumana-khanam/",
  },
  {
    label: "GitHub",
    icon: Github,
    href: "https://github.com/ajkn1904",
  },
  {
    label: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/8801521228030",
  },
  {
    label: "Portfolio",
    icon: Globe,
    href: "https://anika-jumana-khanam-portfolio.vercel.app/",
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact DriveGrid"
        description="Have questions about car or bike rentals, fleet onboarding, or collaborations? Reach out directly."
        imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Modern Dhaka office building"
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {/* Contact Info Grid */}
        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_INFO.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem
                key={item.title}
                className="rounded-lg border border-border bg-background p-6 transition-shadow hover:shadow-md"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-accent text-primary">
                  <Icon className="size-5" />
                </span>
                <h2 className="mt-4 text-sm font-semibold text-foreground">{item.title}</h2>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="mt-1 inline-flex items-center gap-1 break-all text-sm font-medium text-primary hover:underline"
                  >
                    {item.value}
                    {item.external && <ExternalLink className="size-3 shrink-0" />}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Form + HQ / Socials */}
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <FadeIn direction="right" className="lg:col-span-3">
            <ContactForm />
          </FadeIn>

          <FadeIn direction="left" className="space-y-6 lg:col-span-2">
            {/* HQ Card */}
            <div className="overflow-hidden rounded-lg border border-border bg-background shadow-xs">
              <div className="relative h-52 w-full bg-secondary">
                <Image
                  src="https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80"
                  alt="Dhaka, Bangladesh"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-foreground/45" />
                <div className="absolute bottom-4 left-4 text-background">
                  <p className="text-sm font-semibold">DriveGrid HQ</p>
                  <p className="text-xs text-background/85">Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  Dhaka, Bangladesh
                </span>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href="https://www.google.com/maps/place/Dhaka/@23.7807527,90.2545342,11z/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Map
                    <ExternalLink className="size-3.5" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-lg border border-border bg-secondary p-6">
              <h3 className="text-base font-semibold text-foreground">Connect Directly</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Connect for collaborations, hiring inquiries, or technical discussions.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button key={social.label} variant="outline" size="sm" asChild>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                      >
                        <Icon className="size-4 text-primary" />
                        {social.label}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Emergency Support Strip */}
        <FadeIn className="rounded-xl border border-border bg-slate-950 p-6 text-slate-50 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-blue-600 text-white">
                <Phone className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">Emergency Contact</h3>
                <p className="text-sm text-slate-300">
                  Urgent assistance during active rentals — 24/7 support.
                </p>
              </div>
            </div>
            <a
              href="tel:+8801521228030"
              className="text-xl font-semibold text-white hover:text-blue-400 hover:underline sm:text-2xl"
            >
              +8801521228030
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

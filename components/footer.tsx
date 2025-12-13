"use client";

import Link from "next/link";
import {
  FooterSection,
} from "./footer-sections";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS, CONTACT_EMAILS } from "../lib/constants";
import { useConfig } from "@/components/providers/config-provider";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { texts, config } = useConfig();
  const siteName = config.site_settings?.site_name || "Snapify";
  const { t } = useTranslation();

  const companyLinks = [
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
    { label: t("nav.blog"), href: "/blog" },
    { label: "News", href: "/news" }, // Added News link
  ];

  const supportLinks = [
    { label: "Help Center", href: "/help" },
    { label: "FAQ", href: "/faq" },
  ];

  const legalLinks = [
    { label: t("footer.privacy"), href: "/privacy" },
    { label: t("footer.terms"), href: "/terms" },
    { label: "Sitemap", href: "/site-map" },
  ];

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto py-12 px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-bold text-2xl bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-purple-600">
                {siteName}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {texts['footer_about'] || t('hero.description')}
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent =
                  social.icon.toLowerCase() === "github"
                    ? Github
                    : social.icon.toLowerCase() === "twitter"
                      ? Twitter
                      : social.icon.toLowerCase() === "linkedin"
                        ? Linkedin
                        : Mail;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className={`text-muted-foreground hover:text-foreground transition-all p-2.5 rounded-full bg-muted/50 hover:bg-muted ${social.color}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent className="h-4 w-4" />
                  </Link>
                );
              })}
              <Link
                href={CONTACT_EMAILS.general}
                className="text-muted-foreground transition-all p-2.5 rounded-full bg-muted/50 hover:bg-muted hover:text-blue-500"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Column 2: Products/Tools */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">{t('home.tools_title')}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/file-tools" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.file_tools')}</Link></li>
              <li><Link href="/text-seo" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.text_seo')}</Link></li>
              <li><Link href="/developer" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.developer')}</Link></li>
              <li><Link href="/social-media" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.social_media')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-1">
            <FooterSection title={t("nav.more")} links={companyLinks} />
          </div>

          {/* Column 4: Legal & Support */}
          <div className="lg:col-span-1 space-y-8">
            <FooterSection title="Support" links={supportLinks} />
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Legal</h3>
              <ul className="space-y-2 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/40 pt-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              {texts['footer_copyright'] || `© ${new Date().getFullYear()} ${siteName}. ${t('footer.rights')}`}
            </p>
            <div className="flex items-center gap-6">
              {/* Optional: Add extra bottom links or language selector here in future */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

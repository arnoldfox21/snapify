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
      <div className="container mx-auto py-12 px-10">
        <div className="flex flex-col lg:flex-row justify-between gap-8 mb-12 sm:order-1 order-2">
          {/* About Snapify */}
          <div className="text-center lg:text-left max-w-sm">
            <h3 className="font-semibold text-lg mb-4">About {siteName}</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              {texts['footer_about'] || t('hero.description')}
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-6">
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
                    className={`text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted ${social.color}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent className="h-4 w-4" />
                  </Link>
                );
              })}
              <Link
                href={CONTACT_EMAILS.general}
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>

            <div className="text-sm text-muted-foreground">
              <span>{texts['footer_copyright'] || `© ${new Date().getFullYear()} ${siteName}. ${t('footer.rights')}`}</span>
            </div>
          </div>

          {/* Company & Support */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
            <FooterSection title={t("nav.more")} links={companyLinks} />
            <FooterSection title="Support" links={supportLinks} />
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-border/40 pt-8 sm:order-2 order-1">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 text-center max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

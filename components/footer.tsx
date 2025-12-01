"use client";

import Link from "next/link";
import { FooterSection, companyLinks, legalLinks, supportLinks } from "./footer-sections";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t flex justify-center border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Snapify */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Tentang Snapify</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Platform online tools terlengkap untuk kebutuhan file management, text processing, development utilities, dan social media optimization.
              Nikmati kemudahan dan efisiensi dalam bekerja dengan tools profesional kami.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mb-6">
              <Link
                href="https://github.com/snapify"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://twitter.com/snapify_tools"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com/company/snapify"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="mailto:contact@snapify.com"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-muted/50 hover:bg-muted"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>

            <div className="text-sm text-muted-foreground">
              <span>© 2024 Snapify. Semua hak dilindungi.</span>
            </div>
          </div>

          {/* Company & Support */}
          <FooterSection
            title="Perusahaan"
            links={companyLinks}
            className="mb-8 md:mb-0"
          />
          <FooterSection
            title="Bantuan"
            links={supportLinks}
          />

          
        </div>

        {/* Legal Links */}
        <div className="border-t border-border/40 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-6">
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

            <div className="text-sm text-muted-foreground">
              Dibangun dengan ❤️ menggunakan{" "}
              <Link
                href="https://nextjs.org"
                className="hover:text-foreground transition-colors underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js
              </Link>
              ,{" "}
              <Link
                href="https://tailwindcss.com"
                className="hover:text-foreground transition-colors underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                TailwindCSS
              </Link>
              , dan{" "}
              <Link
                href="https://ui.shadcn.com"
                className="hover:text-foreground transition-colors underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                shadcn/ui
              </Link>
              .
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
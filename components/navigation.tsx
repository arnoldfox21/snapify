"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
// Use ES import for icons
import * as lucideIcons from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./language-switcher";

// Mobile navigation item component
interface NavItemProps {
  name: string;
  href: string;
  icon: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  isActive?: boolean;
}

function NavItem({ name, href, icon, className = "", onClick, disabled, isActive }: NavItemProps) {
  const IconComponent = lucideIcons[
    icon as keyof typeof lucideIcons
  ] as React.ElementType;

  return (
    <Link
      href={disabled ? "#" : href}
      className={`
        transition-colors 
        flex items-center
        gap-2
        text-sm
        font-medium
        px-3
        py-2
        rounded-md
        ${disabled
          ? "text-muted-foreground/50 cursor-not-allowed hover:bg-transparent"
          : isActive
            ? "text-foreground bg-accent"
            : "hover:text-foreground/80 text-foreground/60 hover:bg-accent/50"
        }
        ${className}
      `.trim()}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.();
      }}
      aria-disabled={disabled}
    >
      <IconComponent className="h-4 w-4" />
      {name}
    </Link>
  );
}

// Mobile menu component
function MobileMenu({
  isOpen,
  onClose,
  navItems,
  pathname
}: {
  isOpen: boolean;
  onClose: () => void;
  navItems: any[];
  pathname: string;
}) {
  if (!isOpen) return null;

  const isItemActive = (href: string) => {
    // Normalisasi pathname: hapus prefix locale (misal /en, /id)
    // Regex: ^/[a-z]{2} diikuti oleh / atau end of string
    const normalizedPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');
    return normalizedPath === href || pathname.startsWith(href) || normalizedPath.startsWith(href);
  };

  return (
    <div className="absolute top-14 left-0 w-full border-b border-border/40 bg-background/95 dark:bg-zinc-900 backdrop-blur supports-backdrop-filter:bg-background/60 md:hidden">
      <nav className="flex flex-col space-y-1 p-4">
        {/* Primary navigation */}
        <div className="space-y-2 mb-4">
          {navItems.map((item) => (
            <NavItem
              key={item.name}
              name={item.name}
              href={item.href}
              icon={item.icon}
              onClick={onClose}
              className="w-full justify-start py-3"
              isActive={isItemActive(item.href)}
            />
          ))}
        </div>

        {/* Separator */}
        <div className="border-t border-border/40 pt-4 mb-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Company
          </h3>
        </div>

        {/* Theme Toggle & Language in mobile menu */}
        <div className="border-t border-border/40 pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Theme</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Language</span>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </div>
  );
}

// Main header component
export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const pathname = usePathname();

  const primaryNavigation = [
    { name: t("nav.file_tools"), href: "/file-tools", icon: "FileText" },
    { name: t("nav.text_seo"), href: "/text-seo", icon: "Hash" },
    { name: t("nav.developer"), href: "/developer", icon: "Code" },
    { name: t("nav.social_media"), href: "/social-media", icon: "Share2" },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isItemActive = (href: string) => {
    // Normalisasi pathname untuk cek active state
    // Jika path adalah /en/tool, normalized jadi /tool
    // Jika path adalah /tool, tetep /tool
    const normalizedPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');
    if (href === '/' && normalizedPath !== '/') return false;
    return normalizedPath.startsWith(href);
  };

  return (
    <header className="relative lg:sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 dark:bg-gray-700 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto w-full px-10 py-4 flex items-center justify-between">
        {/* Logo - Left positioned */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/images/snapify-logo.png" alt="Snapify" width={100} height={40} className="h-10 w-auto" />
        </Link>

        {/* Desktop Navigation - Centered */}
        <nav className="hidden lg:flex items-center space-x-1 text-sm font-medium">
          {/* Primary Navigation */}
          {primaryNavigation.map((item) => (
            <NavItem
              key={item.name}
              name={item.name}
              href={item.href}
              icon={item.icon}
              isActive={isItemActive(item.href)}
            />
          ))}

          {/* Separator */}
          <div className="h-6 w-px bg-border/40 mx-2"></div>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Theme Toggle */}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile PWA Install & Theme Toggle - visible when desktop nav is hidden */}
        <div className="lg:hidden ml-auto mr-2 flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu Button - HIDDEN because we use BottomNav now */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 hidden" // Permanently hidden for now as we use BottomNav
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="sr-only">Toggle menu</span>
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>

        {/* Mobile Menu - kept for logic but won't be triggered */}
        <MobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} navItems={primaryNavigation} pathname={pathname} />

        {/* BottomNav removed from here to avoid fixed position issues inside sticky header */}
      </div>
    </header>
  );
}

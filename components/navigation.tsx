"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import * as lucideIcons from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./language-switcher";
import GoogleLoginButton from "@/components/ui/GoogleLoginButton";
import { useAuth } from "@/components/providers/auth-provider";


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
  const { user } = useAuth();

  if (!isOpen) return null;

  const isItemActive = (href: string) => {
    const normalizedPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');

    return normalizedPath === href || pathname.startsWith(href) || normalizedPath.startsWith(href);
  };

  return (
    <div className="absolute top-14 left-0 w-full border-b border-border/40 bg-background/95 dark:bg-zinc-900 backdrop-blur supports-backdrop-filter:bg-background/60 md:hidden">
      <nav className="flex flex-col space-y-1 p-4">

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


        <div className="border-t border-border/40 pt-4 mb-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Company
          </h3>
        </div>


        <div className="border-t border-border/40 pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Theme</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Language</span>
            <LanguageSwitcher />
          </div>
          <div className="pt-2">
            {user ? (
              <span className="text-sm font-medium text-muted-foreground px-1">
                Welcome, {user.full_name}
              </span>
            ) : (
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/auth/login" onClick={onClose}>
                  <lucideIcons.LogIn className="w-4 h-4 mr-2" />
                  Login
                </Link>
              </Button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}


export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const pathname = usePathname();
  const { user } = useAuth();

  const primaryNavigation = [
    { name: t("nav.file_tools"), href: "/file-tools", icon: "FileText" },
    { name: t("nav.text_seo"), href: "/text-seo", icon: "Hash" },
    { name: t("nav.developer"), href: "/developer", icon: "Code" },
    { name: t("nav.social_media"), href: "/creator-studio", icon: "Share2" },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isItemActive = (href: string) => {
    const normalizedPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');

    if (href === '/' && normalizedPath !== '/') return false;
    return normalizedPath.startsWith(href);
  };

  return (
    <header className="relative lg:sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 dark:bg-gray-700 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto w-full px-10 py-4 flex items-center justify-between">

        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/snapify-logo.png"
            alt="Snapify"
            width={100}
            height={40}
            className="h-10 w-auto"
            priority
            style={{ width: 'auto', height: 'auto' }}
          />
        </Link>


        <div className="hidden lg:flex items-center space-x-1 text-sm font-medium">

          {primaryNavigation.map((item) => (
            <NavItem
              key={item.name}
              name={item.name}
              href={item.href}
              icon={item.icon}
              isActive={isItemActive(item.href)}
            />
          ))}


          <div className="h-6 w-px bg-border/40 mx-2"></div>


          <LanguageSwitcher />


          <div className="ml-2 flex items-center gap-2">
            <ThemeToggle />
            {user ? (
              <span className="text-sm font-medium text-muted-foreground">
                Welcome, {user.full_name}
              </span>
            ) : (
              <Button variant="ghost" className="h-8 px-2 text-sm text-muted-foreground hover:text-foreground" asChild>
                <Link href="/auth/login">
                  <lucideIcons.LogIn className="w-4 h-4 mr-2" />
                  Login
                </Link>
              </Button>
            )}
          </div>
        </div>


        <div className="lg:hidden ml-auto mr-2 flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>


        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 hidden"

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

        <MobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} navItems={primaryNavigation} pathname={pathname} />

      </div>
    </header>
  );
}

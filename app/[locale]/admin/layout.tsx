"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Settings,
  Newspaper,
  Type,
  Menu,
  Globe,
  Hash,
  MessageSquare,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AdminHeader from "@/components/admin/header";
import AdminFooter from "@/components/admin/footer";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const isLoginPage = pathname === "/admin/login";

    if (!token && !isLoginPage) {
      router.push("/admin/login");
    } else if (token && isLoginPage) {
      router.push("/admin/configuration");
    } else {
      setTimeout(() => setIsLoading(false), 0);
    }
  }, [pathname, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const navItems = [
    { href: "/admin/configuration", label: "Configuration", icon: Settings },
    { href: "/admin/ai-config", label: "AI Configuration", icon: Bot },
    { href: "/admin/news", label: "News", icon: Newspaper },
    { href: "/admin/blog/posts", label: "Blog Posts", icon: Type },
    { href: "/admin/blog/categories", label: "Categories", icon: Menu },
    { href: "/admin/blog/tags", label: "Tags", icon: Hash },
    { href: "/admin/ads", label: "Ad Management", icon: Globe },
    { href: "/admin/texts", label: "Website Texts", icon: Type },
    { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  ];

  // Helper to strip locale from pathname for active state check
  // e.g. /en/admin/configuration -> /admin/configuration
  const normalizedPathname = pathname?.replace(/^\/[a-zA-Z-]{2,}(\/admin)/, '$1') || pathname || "";

  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <AdminHeader />

      <div className="flex flex-1 container">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:pl-4 w-64 flex-col border-r bg-background/60 backdrop-blur-xl supports-backdrop-filter:bg-background/60 py-6 pr-6">
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = normalizedPathname === item.href;
              return (
                <Button
                  key={item.href}
                  variant={isActive ? "secondary" : "ghost"}
                  className={`w-full justify-start ${isActive ? "bg-secondary" : ""}`}
                  asChild
                >
                  <Link href={item.href}>
                    <Icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-border/50">
            <Button
              variant="outline"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/" target="_blank">
                <Globe className="h-4 w-4" />
                View Website
              </Link>
            </Button>
          </div>
        </aside>

        {/* Mobile Nav Button (Hidden on Desktop) */}
        <div className="md:hidden fixed bottom-6 right-6 z-50">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" className="h-12 w-12 rounded-full shadow-lg">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <div className="flex items-center gap-2 mb-8 font-bold text-xl text-primary">
                <span>Snapify Admin</span>
              </div>
              <nav className="flex flex-col gap-2 flex-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-3 rounded-md transition-colors ${normalizedPathname === item.href
                      ? "bg-primary text-primary-foreground font-medium"
                      : "hover:bg-muted"
                      }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-6 border-t border-border/50">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2"
                  asChild
                >
                  <Link href="/" target="_blank">
                    <Globe className="h-4 w-4" />
                    View Website
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="mx-auto max-w-4xl w-full">
            {children}
          </div>
        </main>
      </div>

      <AdminFooter />
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

// Define navigation items to match primary navigation
const navItems = [
  { name: "File Tools", href: "/file-tools", icon: "FileText" },
  { name: "Text & SEO", href: "/text-seo", icon: "Hash" },
  { name: "Developer", href: "/developer", icon: "Code" },
  { name: "Social Media", href: "/social-media", icon: "Share2" },
];

export function BottomNav() {
  const pathname = usePathname();

  // Calculate activeTab directly from pathname
  // Normalize pathname to remove locale if present (e.g. /en/file-tools -> /file-tools)
  const normalizedPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');

  // If not found (e.g. root page "/"), default to 0 to keep UI consistent
  const foundIndex = navItems.findIndex((item) => {
    if (item.href === '/' && normalizedPath !== '/') return false;
    return normalizedPath.startsWith(item.href);
  });
  const activeTab = foundIndex === -1 ? 0 : foundIndex;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 block lg:hidden">
      {/* Container for the SVG and items */}
      <div className="relative h-16 w-full bg-transparent filter drop-shadow-[0_-5px_10px_rgba(0,0,0,0.05)]">
        {/* Animated Background SVG */}
        <div className="absolute inset-0 w-full h-full">
          <BackgroundCurve activeTab={activeTab} totalTabs={navItems.length} />
        </div>

        {/* Navigation Items */}
        <div className="relative flex h-full items-end pb-0">
          {navItems.map((item, index) => {
            const Icon = LucideIcons[item.icon as keyof typeof LucideIcons] as React.ElementType;
            const isActive = activeTab === index;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-1 flex-col items-center justify-end h-full z-20 group outline-none"
              >
                <div className="relative flex flex-col items-center justify-center w-full pb-3">

                  {/* Floating Circle for Active Icon */}
                  {isActive && (
                    <motion.div
                      layoutId="floating-circle"
                      className="absolute -top-6 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center shadow-md ring-4 ring-transparent"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <Icon size={20} className="text-white" />
                    </motion.div>
                  )}

                  {/* Icon for Inactive State */}
                  <div className={cn(
                    "flex flex-col items-center transition-all duration-300",
                    isActive ? "opacity-0 translate-y-10" : "opacity-100"
                  )}>
                    <Icon size={20} className="text-foreground group-hover:text-purple-600 transition-colors" />
                  </div>

                  {/* Label */}
                  <span className={cn(
                    "text-[10px] font-medium mt-1 transition-all duration-300",
                    isActive ? "text-purple-600 translate-y-1 opacity-100" : "text-foreground opacity-100"
                  )}>
                    {item.name}
                  </span>

                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BackgroundCurve({ activeTab, totalTabs }: { activeTab: number; totalTabs: number }) {
  const width = 400; // Normalized width
  const height = 64;
  const tabWidth = width / totalTabs;

  // Center X of the active tab
  const cX = (activeTab * tabWidth) + (tabWidth / 2);

  // Cubic bezier approximation for organic yet precise notch
  const d = `
      M 0 0
      L ${cX - 45} 0
      Q ${cX - 30} 0 ${cX - 20} 15
      Q ${cX} 35 ${cX + 20} 15
      Q ${cX + 30} 0 ${cX + 45} 0
      L ${width} 0
      L ${width} ${height}
      L 0 ${height}
      Z
  `;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="w-full h-full drop-shadow-sm"
    >
      <motion.path
        d={d}
        className="fill-white dark:fill-gray-800 stroke-border"
        strokeWidth="1"
        initial={false}
        animate={{ d }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
      />
    </svg>
  );
}

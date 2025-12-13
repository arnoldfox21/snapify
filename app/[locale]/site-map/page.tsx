import { Metadata } from "next";
import Link from "next/link";
import {
  TOOL_CATEGORIES,
  PRIMARY_NAVIGATION,
  SECONDARY_NAVIGATION,
  FOOTER_LINKS
} from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Sitemap | Snapify",
  description: "Browse all available pages and tools on Snapify.",
};

export default function SitemapPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl font-bold mb-2">Sitemap</h1>
      <p className="text-muted-foreground mb-8">
        Overview of all pages and tools available on Snapify.
      </p>

      <div className="grid gap-8">
        {/* Main Pages */}
        <section>
          <h2 className="text-xl font-semibold mb-4 px-1">Pages</h2>
          <Card>
            <CardHeader className="py-4">
              <CardTitle className="text-base">General</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                <li>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-2"></span>
                    Home
                  </Link>
                </li>
                {PRIMARY_NAVIGATION.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-2"></span>
                      {item.name}
                    </Link>
                  </li>
                ))}
                {SECONDARY_NAVIGATION.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-2"></span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Tools Categories */}
        <section>
          <h2 className="text-xl font-semibold mb-4 px-1">Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOL_CATEGORIES.map((category) => (
              <Card key={category.title}>
                <CardHeader className="py-4 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <category.icon className={`h-5 w-5 ${category.color}`} />
                    <CardTitle className="text-base">
                      <Link href={category.href} className="hover:underline">
                        {category.title}
                      </Link>
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="grid grid-cols-1 gap-2">
                    {category.tools.map((tool) => (
                      <li key={tool}>
                        {/* Note: In a real app, you would mapping tool names to actual routes if available. 
                            Since we only have category routes in constants, we just list the names here. 
                            Ideally, TOOL_CATEGORIES should have hrefs for each tool. 
                            For now, we link to the category page. */}
                        <Link href={category.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-2"></span>
                          {tool}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Legal Pages */}
        <section>
          <h2 className="text-xl font-semibold mb-4 px-1">Legal</h2>
          <Card>
            <CardContent className="py-6">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FOOTER_LINKS.legal.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-2"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

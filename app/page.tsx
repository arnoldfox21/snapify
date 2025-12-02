import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TOOL_CATEGORIES } from "@/lib/constants";
import FeaturedSection from "@/components/home/featured-section";
import NewsletterSection from "@/components/home/newsletter-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-background to-muted">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Welcome to <span className="text-primary">Snapify</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Your one-stop destination for powerful online tools. Convert files, optimize content,
            boost productivity, and manage social media - all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link href="/file-tools">
                Explore All Tools
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {TOOL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const tools = category.tools.slice(0, 3); // Show only 3 tools per category
            return (
              <Card key={category.title} className="group hover:shadow-xl transition-all duration-500">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-lg ${category.bgColor}`}>
                      <Icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {tools.map((tool) => (
                      <li key={tool} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-muted rounded-full mr-3"></div>
                        <div className="flex-1">
                          <div className="font-medium">{tool}</div>
                          <div className="text-xs text-muted-foreground">•</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-center">
                    <Button size="lg" className="text-lg px-8 py-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                      <Link href={category.href}>
                        Explore All Tools
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <FeaturedSection />
        <NewsletterSection />
      </main>
    </div>
  );
}

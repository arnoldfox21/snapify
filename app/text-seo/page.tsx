import Link from "next/link";
import { ArrowLeft, Hash, Type, TextCursor, CaseSensitive, Link as LinkIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const textSeoTools = [
  {
    title: "Keyword Generator",
    description: "Generate relevant keywords for your content and SEO strategy",
    icon: Hash,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    href: "/text-seo/keyword-generator",
    features: ["Long-tail keywords", "Search volume", "Competition analysis"]
  },
  {
    title: "Word Counter",
    description: "Count words, characters, and analyze text statistics",
    icon: Type,
    color: "text-green-600",
    bgColor: "bg-green-50",
    href: "/text-seo/word-counter",
    features: ["Real-time counting", "Character analysis", "Reading time"]
  },
  {
    title: "Remove Duplicate Lines",
    description: "Remove duplicate lines from text while preserving order",
    icon: TextCursor,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    href: "/text-seo/remove-duplicates",
    features: ["Case-sensitive/insensitive", "Preserve order", "Bulk processing"]
  },
  {
    title: "Case Converter",
    description: "Convert text between different case formats",
    icon: CaseSensitive,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    href: "/text-seo/case-converter",
    features: ["UPPERCASE", "lowercase", "Title Case", "Sentence case"]
  },
  {
    title: "URL Extractor",
    description: "Extract and validate URLs from text content",
    icon: LinkIcon,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    href: "/text-seo/url-extractor",
    features: ["HTTP/HTTPS detection", "Domain filtering", "Export results"]
  }
];

export default function TextSeoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-foreground mb-4">Text & SEO Tools</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Optimize your content and improve SEO with our comprehensive text processing and analysis tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {textSeoTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.title} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-3 rounded-lg ${tool.bgColor}`}>
                    <Icon className={`h-6 w-6 ${tool.color}`} />
                  </div>
                  <CardTitle className="text-xl">{tool.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {tool.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-muted rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <Link href={tool.href}>
                    Use Tool
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 bg-green-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Why Use Our Text & SEO Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-green-600">🚀</span>
            </div>
            <h3 className="font-semibold mb-2">Boost SEO</h3>
            <p className="text-sm text-muted-foreground">Improve your content&apos;s visibility with keyword analysis and optimization.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-green-600">⚡</span>
            </div>
            <h3 className="font-semibold mb-2">Real-time Processing</h3>
            <p className="text-sm text-muted-foreground">Get instant results as you type with our live analysis tools.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-green-600">📊</span>
            </div>
            <h3 className="font-semibold mb-2">Detailed Insights</h3>
            <p className="text-sm text-muted-foreground">Comprehensive statistics and recommendations to improve your content.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
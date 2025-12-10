"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Hash, Type, TextCursor, CaseSensitive, Link as LinkIcon, ArrowRight, TrendingUp, Search, FileBarChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const textSeoTools = [
  {
    title: "Keyword Generator",
    description: "Discover high-impact keywords for your content strategy",
    icon: Hash,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    href: "/text-seo/keyword-generator",
    features: ["Long-tail suggestions", "Search volume", "Competition metrics"]
  },
  {
    title: "Word Counter",
    description: "Detailed text analysis and reading time estimation",
    icon: Type,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    borderColor: "group-hover:border-teal-500/50",
    href: "/text-seo/word-counter",
    features: ["Character count", "Paragraph count", "Reading time"]
  },
  {
    title: "Remove Duplicates",
    description: "Clean up lists by removing duplicate entries instantly",
    icon: TextCursor,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/text-seo/remove-duplicates",
    features: ["Case sensitivity", "Preserve order", "Bulk processing"]
  },
  {
    title: "Case Converter",
    description: "Transform text between various casing formats",
    icon: CaseSensitive,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "group-hover:border-green-500/50",
    href: "/text-seo/case-converter",
    features: ["PascalCase", "camelCase", "snake_case", "UPPERCASE"]
  },
  {
    title: "URL Extractor",
    description: "Extract and validate links from any text segment",
    icon: LinkIcon,
    color: "text-lime-500",
    bgColor: "bg-lime-500/10",
    borderColor: "group-hover:border-lime-500/50",
    href: "/text-seo/url-extractor",
    features: ["HTTP/HTTPS check", "Domain filter", "Export list"]
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function TextSeoPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 md:py-12">

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Button variant="ghost" asChild className="hover:bg-primary/5 -ml-2 mb-6 text-muted-foreground hover:text-foreground">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                <Search className="w-4 h-4" />
                <span>Text Optimization Suite</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Optimize Content <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-600 animate-gradient">
                  Maximize Reach
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                A comprehensive toolkit to refine your text, boost SEO performance, and analyze content metrics. Elevate your writing to rank higher and read better.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex-1 relative w-full max-w-[500px]"
            >
              <div className="relative aspect-square w-full animate-float">
                <div className="absolute inset-0 bg-linear-to-tr from-emerald-500/20 to-teal-500/20 rounded-[3rem] blur-3xl transform rotate-6" />
                <Image
                  src="/images/text_seo_hero.png"
                  alt="Text and SEO Tools 3D Illustration"
                  width={600}
                  height={600}
                  className="relative z-10 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {textSeoTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div key={tool.title} variants={item}>
                <Card className={`group h-full bg-card/50 backdrop-blur-sm border-muted/60 hover:border-transparent hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 relative overflow-hidden border-2 ${tool.borderColor}`}>
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br ${tool.bgColor.replace('/10', '/5')} to-transparent pointer-events-none`} />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`p-3.5 rounded-xl ${tool.bgColor} group-hover:scale-110 transition-transform duration-300 ring-1 ring-inset ring-black/5 dark:ring-white/10`}>
                        <Icon className={`h-6 w-6 ${tool.color}`} />
                      </div>
                      <CardTitle className="text-xl font-bold">{tool.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base line-clamp-2">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <ul className="space-y-2 mb-6">
                      {tool.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <div className={`w-1.5 h-1.5 rounded-full mr-2.5 ${tool.color.replace('text-', 'bg-')}/60`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 mt-auto">
                      <Button className="w-full transition-colors" variant="secondary" asChild>
                        <Link href={tool.href} className="flex items-center justify-center">
                          Start Optimizing
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-secondary/30 border border-border/50 p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Use Our SEO Tools?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Data-driven insights to refine your content strategy and technical SEO.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Boost Rankings</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Improve your search engine visibility with targeted keyword analysis and optimization.
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-teal-100 dark:bg-teal-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Search className="h-7 w-7 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Analysis</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get instant feedback on your text structure, readability, and keyword density.
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FileBarChart className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Content Insights</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Detailed statistics help you understand your content quality and improvement areas.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
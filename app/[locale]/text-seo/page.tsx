"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Hash, Type, TextCursor, CaseSensitive, Link as LinkIcon, ArrowRight, TrendingUp, Search, FileBarChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const textSeoTools = [
  {
    id: "keyword_generator",
    icon: Hash,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    href: "/text-seo/keyword-generator",
  },
  {
    id: "word_counter",
    icon: Type,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    borderColor: "group-hover:border-teal-500/50",
    href: "/text-seo/word-counter",
  },
  {
    id: "remove_duplicates",
    icon: TextCursor,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/text-seo/remove-duplicates",
  },
  {
    id: "case_converter",
    icon: CaseSensitive,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "group-hover:border-green-500/50",
    href: "/text-seo/case-converter",
  },
  {
    id: "url_extractor",
    icon: LinkIcon,
    color: "text-lime-500",
    bgColor: "bg-lime-500/10",
    borderColor: "group-hover:border-lime-500/50",
    href: "/text-seo/url-extractor",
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
  const { t } = useTranslation();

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
              {t('nav.home')}
            </Link>
          </Button>

          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                <Search className="w-4 h-4" />
                <span>{t('pages.text_seo.badge')}</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                {t('pages.text_seo.hero_title')}
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                {t('pages.text_seo.hero_desc')}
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
            const features = t(`tool_details.${tool.id}.features`, { returnObjects: true }) as string[];

            return (
              <motion.div key={tool.id} variants={item}>
                <Card className={`group h-full bg-card/50 backdrop-blur-sm border-muted/60 hover:border-transparent hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 relative overflow-hidden border-2 ${tool.borderColor}`}>
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br ${tool.bgColor.replace('/10', '/5')} to-transparent pointer-events-none`} />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`p-3.5 rounded-xl ${tool.bgColor} group-hover:scale-110 transition-transform duration-300 ring-1 ring-inset ring-black/5 dark:ring-white/10`}>
                        <Icon className={`h-6 w-6 ${tool.color}`} />
                      </div>
                      <CardTitle className="text-xl font-bold">{t(`tool_details.${tool.id}.title`)}</CardTitle>
                    </div>
                    <CardDescription className="text-base line-clamp-2">
                      {t(`tool_details.${tool.id}.description`)}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <ul className="space-y-2 mb-6">
                      {Array.isArray(features) && features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <div className={`w-1.5 h-1.5 rounded-full mr-2.5 ${tool.color.replace('text-', 'bg-')}/60`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 mt-auto">
                      <Button className="w-full transition-colors" variant="secondary" asChild>
                        <Link href={tool.href} className="flex items-center justify-center">
                          {t('pages.text_seo.start_optimizing')}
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
            <h2 className="text-3xl font-bold mb-4">{t('pages.text_seo.why_title')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t('pages.text_seo.why_desc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.text_seo.benefits.rankings.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.text_seo.benefits.rankings.desc')}
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-teal-100 dark:bg-teal-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Search className="h-7 w-7 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.text_seo.benefits.analysis.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.text_seo.benefits.analysis.desc')}
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FileBarChart className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.text_seo.benefits.insights.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.text_seo.benefits.insights.desc')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
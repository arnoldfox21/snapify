"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Zap, Shield, Globe2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useConfig } from "@/components/providers/config-provider";
import PageLoader from "@/components/ui/page-loader";
import { TOOL_CATEGORIES } from "@/lib/constants";
import FeaturedSection from "@/components/home/featured-section";
import FeaturedPostsSection from "@/components/home/featured-posts-section";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import GoogleLoginButton from "@/components/ui/GoogleLoginButton";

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

export default function Home() {
  const { texts, isLoading } = useConfig();
  const { t } = useTranslation();

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
      </div>

      <main className="container relative z-10 mx-auto px-4 py-8 md:py-12">

        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col lg:flex-row items-center justify-between gap-12 mb-20">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>{t('hero.title') || "Next-Gen Digital Tools"}</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              {t('hero.title').split(" ").slice(0, 2).join(" ")} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 animate-gradient">
                {t('hero.title').split(" ").slice(2).join(" ")}
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {texts['welcome_description'] || t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105" asChild>
                <Link href="/file-tools">
                  {t('hero.get_started')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="ghost" className="h-14 px-8 text-lg rounded-full hover:bg-primary/5 transition-all" asChild>
                <Link href="/auth/login">
                  Log in
                </Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-muted-foreground text-sm font-medium">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span>Secure Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-blue-500" />
                <span>100% Free</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 relative w-full aspect-square max-w-[600px] lg:max-w-none"
          >
            <div className="relative w-full h-full animate-float">
              <Image
                src="/images/home_hero_3d.png"
                alt="Digital Productivity Illustration"
                fill
                className="object-contain drop-shadow-2xl"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </section>

        {/* Tool Categories */}
        <motion.section
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">{t('home.tools_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t('home.tools_subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TOOL_CATEGORIES.map((category) => {
              const Icon = category.icon;
              // Display more tools to show off variety
              const tools = category.tools.slice(0, 5);

              return (
                <motion.div key={category.title} variants={item}>
                  <Card className="group h-full bg-background/50 backdrop-blur-md border-muted/60 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden relative">
                    {/* Gradient Background Effect */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-linear-to-br ${category.gradient || 'from-primary to-primary/50'} pointer-events-none`} />

                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <div className={`p-4 rounded-2xl ${category.bgColor} group-hover:scale-110 transition-transform duration-300 ring-1 ring-inset ring-black/5 dark:ring-white/10 relative overflow-hidden`}>
                          <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-linear-to-br ${category.gradient} transition-opacity duration-300`} />
                          <Icon className={`h-8 w-8 ${category.color} relative z-10`} />
                        </div>
                        <CardTitle className="text-2xl font-bold">{t(category.titleKey || category.title)}</CardTitle>
                      </div>
                      <CardDescription className="text-base line-clamp-2">
                        {t(category.descriptionKey || category.description)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-8">
                        {tools.map((tool) => (
                          <li key={tool} className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                            <div className={`w-1.5 h-1.5 rounded-full mr-3 bg-gradient-to-r ${category.gradient || 'from-primary to-primary/50'} opacity-60 group-hover:opacity-100 transition-opacity`}></div>
                            {tool}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full rounded-xl transition-all duration-300 border border-transparent group-hover:scale-[1.02] active:scale-[0.98]
                          bg-muted hover:bg-linear-to-r hover:text-white dark:hover:text-white
                          ${category.gradient ? `hover:${category.gradient}` : 'hover:bg-primary'}
                        `}
                        variant="secondary"
                        asChild
                      >
                        <Link href={category.href}>
                          Explore Collection
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <section className="mb-24">
          <FeaturedPostsSection />
        </section>

        <section className="mb-24">
          <FeaturedPostsSection type="news" />
        </section>

        <section className="mb-24">
          <FeaturedSection />
        </section>

      </main>
    </div >
  );
}

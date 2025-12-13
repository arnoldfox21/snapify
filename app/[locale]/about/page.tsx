"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Users, Target, Shield, Zap, Code, FileText, Share2, Award, Heart, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Zap,
      title: t('about.features.lightning_fast.title'),
      description: t('about.features.lightning_fast.desc')
    },
    {
      icon: Shield,
      title: t('about.features.privacy_first.title'),
      description: t('about.features.privacy_first.desc')
    },
    {
      icon: Users,
      title: t('about.features.user_friendly.title'),
      description: t('about.features.user_friendly.desc')
    },
    {
      icon: Code,
      title: t('about.features.developer_focused.title'),
      description: t('about.features.developer_focused.desc')
    },
    {
      icon: Award,
      title: t('about.features.professional_quality.title'),
      description: t('about.features.professional_quality.desc')
    },
    {
      icon: Target,
      title: t('about.features.multi_purpose.title'),
      description: t('about.features.multi_purpose.desc')
    }
  ];

  const stats = [
    { number: "15+", label: t('about.stats.tools') },
    { number: "100K+", label: t('about.stats.users') },
    { number: "1M+", label: t('about.stats.processed') },
    { number: "99.9%", label: t('about.stats.uptime') }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">

        {/* Navigation */}
        <div className="mb-12">
          <Button variant="ghost" asChild className="pl-0 hover:pl-2 transition-all">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              {t('nav.home')}
            </Link>
          </Button>
        </div>

        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300">
              {t('about.hero.badge')}
            </Badge>
            <h1 className="text-5xl font-bold tracking-tight">
              {t('about.hero.title_prefix')} <br />
              <span className="text-blue-600">{t('about.hero.title_suffix')}</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('about.hero.description')}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t">
              {stats.map((stat, index) => (
                <div key={index} className="">
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative w-full aspect-square max-w-[500px] lg:max-w-none">
            <div className="relative w-full h-full p-8 bg-linear-to-br from-blue-50/50 to-purple-50/50 rounded-full dark:from-blue-900/10 dark:to-purple-900/10">
              <Image
                src="/images/about_vision_illustration.png"
                alt="Snapify Team Vision"
                width={800}
                height={800}
                className="object-contain w-full h-full drop-shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* Values / Features Grid */}
        <section className="mb-24">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">{t('about.features.title')}</h2>
            <p className="text-muted-foreground text-lg">{t('about.features.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-none shadow-lg shadow-gray-100/50 dark:shadow-none bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Mission Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-blue-600 to-purple-600 text-white p-12 md:p-20 text-center mb-24">
          {/* Background Circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <div className="inline-block p-3 rounded-full bg-white/20 backdrop-blur-sm mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold">{t('about.mission.title')}</h2>
            <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
              {t('about.mission.description')}
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Button size="lg" variant="secondary" className="rounded-full text-blue-700 hover:text-blue-800" asChild>
                <Link href="/file-tools">{t('about.mission.cta')}</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
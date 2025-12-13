"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, FileText, Merge, File, Download, ArrowRight, Shield, Zap, CheckCircle2, Image as ImageIcon, FolderArchive, Lock, Unlock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const fileTools = [
  {
    id: "pdf_to_word",
    icon: FileText,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/file-tools/pdf-to-word",
  },
  {
    id: "pdf_compressor",
    icon: File,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "group-hover:border-red-500/50",
    href: "/file-tools/compress-pdf",
  },
  {
    id: "image_converter",
    icon: ImageIcon,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "group-hover:border-amber-500/50",
    href: "/file-tools/image-converter",
  },
  {
    id: "image_compressor",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "group-hover:border-yellow-500/50",
    href: "/file-tools/compress-image",
  },
  {
    id: "pdf_merger",
    icon: Merge,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
    href: "/file-tools/merge-pdf",
  },
  {
    id: "pdf_text_extractor",
    icon: Download,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/file-tools/extract-text",
  },
  {
    id: "pdf_protector",
    icon: Lock,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    href: "/file-tools/pdf-protector",
  },
  {
    id: "pdf_unlocker",
    icon: Unlock,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "group-hover:border-amber-500/50",
    href: "/file-tools/pdf-unlocker",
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

export default function FileToolsPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
                <FolderArchive className="w-4 h-4" />
                <span>{t('pages.file_tools.badge')}</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                {t('pages.file_tools.hero_title')}
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                {t('pages.file_tools.hero_desc')}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex-1 relative w-full max-w-[500px]"
            >
              <div className="relative aspect-square w-full animate-float">
                <div className="absolute inset-0 bg-linear-to-tr from-blue-500/20 to-cyan-500/20 rounded-[3rem] blur-3xl transform rotate-6 pointer-events-none" />
                <Image
                  src="/images/file_tools_hero.png"
                  alt="File Management Tools 3D Illustration"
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
          {fileTools.map((tool) => {
            const Icon = tool.icon;
            const features = t(`tool_details.${tool.id}.features`, { returnObjects: true }) as string[];

            return (
              <motion.div key={tool.id} variants={item}>
                <Card className={`group h-full bg-card/50 backdrop-blur-sm border-muted/60 hover:border-transparent hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 relative overflow-hidden border-2 ${tool.borderColor}`}>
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
                          {t('pages.file_tools.launch_tool')}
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
            <h2 className="text-3xl font-bold mb-4">{t('pages.file_tools.why_title')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t('pages.file_tools.why_desc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield className="h-7 w-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.file_tools.benefits.private.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.file_tools.benefits.private.desc')}
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-cyan-100 dark:bg-cyan-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Zap className="h-7 w-7 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.file_tools.benefits.fast.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.file_tools.benefits.fast.desc')}
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pages.file_tools.benefits.quality.title')}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('pages.file_tools.benefits.quality.desc')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


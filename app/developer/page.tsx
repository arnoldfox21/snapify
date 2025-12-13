"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Code, Key, Hash, Shield, Users, ScanSearch, ArrowRight, Sparkles, Terminal, FileImage, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const developerTools = [
  {
    title: "JSON Formatter",
    description: "Format, validate, and minify JSON data instantly",
    icon: Code,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/developer/json-formatter",
    features: ["Syntax validation", "Pretty printing", "Error detection"]
  },
  {
    title: "Regex Generator",
    description: "Generate and test Regular Expressions with AI",
    icon: ScanSearch,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "group-hover:border-indigo-500/50",
    href: "/developer/regex-generator",
    features: ["AI Powered", "Real-time testing", "Common patterns"]
  },
  {
    title: "Base64 Converter",
    description: "Encode and decode text or files using Base64",
    icon: Key,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "group-hover:border-green-500/50",
    href: "/developer/base64",
    features: ["Text support", "File support", "Instant results"]
  },
  {
    title: "UUID Generator",
    description: "Generate cryptographically secure UUIDs",
    icon: Hash,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
    href: "/developer/uuid-generator",
    features: ["v4 (Random)", "v1 (Time-based)", "Bulk generation"]
  },
  {
    title: "Hash Generator",
    description: "Secure hashing for texts and passwords",
    icon: Shield,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "group-hover:border-orange-500/50",
    href: "/developer/hash-generator",
    features: ["MD5, SHA-256", "SHA-512", "Real-time update"]
  },
  {
    title: "JWT Decoder",
    description: "Debug and view JSON Web Tokens",
    icon: Users,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "group-hover:border-pink-500/50",
    href: "/developer/jwt-decoder",
    features: ["Header & Payload", "Signature check", "Expiry status"]
  },
  {
    title: "Image Base64",
    description: "Convert images to Base64 strings",
    icon: FileImage,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    borderColor: "group-hover:border-rose-500/50",
    href: "/developer/image-base64",
    features: ["Image Encoding", "Base64 Decoding", "Preview"]
  },
  {
    title: "Timestamp Converter",
    description: "Convert Unix timestamps to human dates",
    icon: Clock,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/developer/timestamp-converter",
    features: ["Unix to Date", "Date to Unix", "Live Clock"]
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

export default function DeveloperPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-medium">
                <Terminal className="w-4 h-4" />
                <span>Developer Toolkit</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Streamline Your <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-blue-600 animate-gradient">
                  Development Workflow
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                A suite of powerful, secure, and client-side tools designed to boost productivity. From JSON formatting to Regex generation, handle your daily dev tasks instantly.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex-1 relative w-full max-w-[500px]"
            >
              <div className="relative aspect-square w-full animate-float">
                <div className="absolute inset-0 bg-linear-to-tr from-purple-500/20 to-blue-500/20 rounded-[3rem] blur-3xl transform rotate-6" />
                <Image
                  src="/images/developer_hero.png"
                  alt="Developer Tools 3D Illustration"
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
          {developerTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div key={tool.title} variants={item}>
                <Card className={`group h-full bg-card/50 backdrop-blur-sm border-muted/60 hover:border-transparent hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 relative overflow-hidden border-2 ${tool.borderColor}`}>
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
                          Open Tool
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
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Dev Tools?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Built with performance and privacy in mind, giving you the best development experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="h-7 w-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Modern & Clean</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Distraction-free interfaces with syntax highlighting and instant feedback.
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield className="h-7 w-7 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">100% Client-Side</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your data never leaves your browser. Logic runs locally for maximum security.
              </p>
            </div>

            <div className="text-center group p-4 rounded-2xl hover:bg-background/50 transition-colors">
              <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Code className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Developer First</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Designed for efficiency with keyboard shortcuts and developer-friendly formats.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
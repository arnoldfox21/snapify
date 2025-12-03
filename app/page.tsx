"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TOOL_CATEGORIES } from "@/lib/constants";
import FeaturedSection from "@/components/home/featured-section";
import NewsletterSection from "@/components/home/newsletter-section";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-background to-muted/50">
      <main className="container mx-auto px-4 py-16 md:py-24">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight"
          >
            Welcome to <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Snapify</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Your one-stop destination for powerful online tools. Convert files, optimize content,
            boost productivity, and manage social media - all in one place.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105" asChild>
              <Link href="/social-media">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Tool Categories */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
        >
          {TOOL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const tools = category.tools.slice(0, 3);
            const isSocialMedia = category.title === "Social Media";

            return (
              <motion.div key={category.title} variants={item}>
                <Card className={`group h-full transition-all duration-500 border-2 hover:border-primary/20 ${isSocialMedia ? "hover:shadow-2xl hover:-translate-y-2" : "opacity-80 grayscale-[0.5] hover:opacity-100 hover:grayscale-0"}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3.5 rounded-xl ${category.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`h-7 w-7 ${category.color}`} />
                        </div>
                        <CardTitle className="text-2xl font-bold">{category.title}</CardTitle>
                      </div>
                      {!isSocialMedia && (
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 text-nowrap px-3 py-1">
                          Under Construction
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {tools.map((tool) => (
                        <li key={tool} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <div className={`w-2 h-2 rounded-full mr-3 ${isSocialMedia ? "bg-primary" : "bg-muted-foreground"}`}></div>
                          <div className="flex-1 font-medium">{tool}</div>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-center mt-auto">
                      <Button 
                        size="lg" 
                        className={`w-full text-lg py-6 transition-all duration-300 rounded-xl ${
                          isSocialMedia 
                            ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:scale-[1.02]" 
                            : "opacity-50 cursor-not-allowed"
                        }`} 
                        asChild={isSocialMedia}
                        disabled={!isSocialMedia}
                      >
                        {isSocialMedia ? (
                          <Link href={category.href}>
                            Explore Tools
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                        ) : (
                          <span className="flex items-center justify-center">
                            Explore Tools
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </span>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <FeaturedSection />
        <NewsletterSection />
      </main>
    </div>
  );
}

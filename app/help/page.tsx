"use client";

import { useState } from "react";
import { Search, FileImage, FileText, Shield, HelpCircle, Mail, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const topics = [
    {
      icon: FileImage,
      title: "Image Tools",
      description: "Learn how to compress, convert, and edit images.",
      link: "/image-tools"
    },
    {
      icon: FileText,
      title: "Image Tools",
      description: "Guides for merging, splitting, and converting PDFs.",
      link: "/file-tools/image-converter"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "How we handle your files and data.",
      link: "#privacy"
    },
    {
      icon: BookOpen,
      title: "Getting Started",
      description: "New to Snapify? Start here.",
      link: "#getting-started"
    }
  ];

  const faqs = [
    {
      question: "Is Snapify free to use?",
      answer: "Yes, Snapify offers a wide range of free online tools. We also have premium features for power users who need higher limits and faster processing."
    },
    {
      question: "Are my files safe?",
      answer: "Absolutely. failed uploads are automatically deleted. Processed files are stored temporarily for download and are automatically deleted from our servers after 1 hour. We do not access or share your files."
    },
    {
      question: "What is the maximum file size I can upload?",
      answer: "For free users, the file size limit is typically 50MB per file. Premium users can upload files up to 1GB."
    },
    {
      question: "Can I use Snapify on mobile?",
      answer: "Yes! Snapify is fully responsive and works great on smartphones and tablets. You can even install it as a PWA for a native app-like experience."
    },
    {
      question: "How do I report a bug?",
      answer: "If you encounter any issues, please check our status page or contact us directly via the support form below."
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <section className="bg-primary/5 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            How can we help you?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Search for answers, browse topics, or contact our support team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-xl mx-auto mt-8"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for answers..."
              className="pl-12 h-14 text-lg bg-card shadow-sm rounded-full border-primary/20 focus-visible:ring-primary/30"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={topic.link}>
                <Card className="h-full hover:shadow-md transition-all hover:border-primary/50 cursor-pointer group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <topic.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{topic.title}</CardTitle>
                    <CardDescription>{topic.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Quick answers to common questions about Snapify.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4 bg-card shadow-sm">
                <AccordionTrigger className="text-left font-medium text-lg py-4 hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No results found for "{searchQuery}"</p>
            </div>
          )}
        </Accordion>
      </section>

      {/* Contact CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary rounded-3xl p-8 md:p-12 max-w-5xl mx-auto text-center text-primary-foreground relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Still need help?</h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Our support team is always ready to assist you. Get in touch with us and we'll get back to you as soon as possible.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="gap-2 text-lg h-14 px-8 shadow-lg">
                  <Mail className="w-5 h-5" />
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

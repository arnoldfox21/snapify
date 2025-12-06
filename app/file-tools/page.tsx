"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Image, Merge, File, Download, ArrowRight, Shield, Zap, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const fileTools = [
  {
    title: "PDF to Word Converter",
    description: "Convert PDF documents to editable Word format",
    icon: FileText,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    href: "/file-tools/pdf-to-word",
    features: ["Preserve formatting", "High quality conversion", "Fast processing"]
  },
  {
    title: "PDF Compressor",
    description: "Reduce PDF file size without losing quality",
    icon: File,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    href: "/file-tools/compress-pdf",
    features: ["Maintain quality", "Multiple compression levels", "Batch processing"]
  },
  {
    title: "Image to JPG/PNG Converter",
    description: "Convert between different image formats",
    icon: Image,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    href: "/file-tools/image-converter",
    features: ["Multiple formats", "Quality control", "Batch conversion"]
  },
  {
    title: "Image Compressor",
    description: "Compress images while maintaining quality",
    icon: ImageIcon,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
    href: "/file-tools/compress-image",
    features: ["Smart compression", "Format selection", "Size comparison"]
  },
  {
    title: "PDF Merger",
    description: "Combine multiple PDF files into one document",
    icon: Merge,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    href: "/file-tools/merge-pdf",
    features: ["Drag and drop", "Arrange order", "Secure merging"]
  },
  {
    title: "Extract Text from PDF",
    description: "Extract text content from PDF documents",
    icon: Download,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    href: "/file-tools/extract-text",
    features: ["OCR support", "Format preservation", "Quick extraction"]
  }
];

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

export default function FileToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/50">
      <div className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <Button variant="ghost" asChild className="mb-6 hover:bg-primary/10">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
            File Tools
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Powerful file manipulation tools to convert, compress, merge, and extract content from your documents and images.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {fileTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div key={tool.title} variants={item}>
                <Card className="group h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`p-3.5 rounded-xl ${tool.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-7 w-7 ${tool.color}`} />
                      </div>
                      <CardTitle className="text-xl font-bold">{tool.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {tool.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <div className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4">
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                        <Link href={tool.href} className="flex items-center justify-center">
                          Use Tool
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

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border rounded-2xl p-8 md:p-12 shadow-sm"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Why Use Our File Tools?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto rotate-3 hover:rotate-6 transition-transform">
                <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold">Secure Processing</h3>
              <p className="text-muted-foreground leading-relaxed">
                All files are processed locally in your browser. We never store or access your sensitive documents.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto -rotate-3 hover:-rotate-6 transition-transform">
                <Zap className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold">Lightning Fast</h3>
              <p className="text-muted-foreground leading-relaxed">
                Optimized algorithms ensure quick processing even for large files, saving you valuable time.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto rotate-3 hover:rotate-6 transition-transform">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold">High Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                Maintain the original quality and formatting of your files with our advanced conversion engines.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
import Link from "next/link";
import { ArrowLeft, FileText, Image, Merge, File, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fileTools = [
  {
    title: "PDF to Word Converter",
    description: "Convert PDF documents to editable Word format",
    icon: FileText,
    color: "text-red-600",
    bgColor: "bg-red-50",
    href: "/file-tools/pdf-to-word",
    features: ["Preserve formatting", "High quality conversion", "Fast processing"]
  },
  {
    title: "PDF Compressor",
    description: "Reduce PDF file size without losing quality",
    icon: File,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    href: "/file-tools/compress-pdf",
    features: ["Maintain quality", "Multiple compression levels", "Batch processing"]
  },
  {
    title: "Image to JPG/PNG Converter",
    description: "Convert between different image formats",
    icon: Image,
    color: "text-green-600",
    bgColor: "bg-green-50",
    href: "/file-tools/image-converter",
    features: ["Multiple formats", "Quality control", "Batch conversion"]
  },
  {
    title: "PDF Merger",
    description: "Combine multiple PDF files into one document",
    icon: Merge,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    href: "/file-tools/merge-pdf",
    features: ["Drag and drop", "Arrange order", "Secure merging"]
  },
  {
    title: "Extract Text from PDF",
    description: "Extract text content from PDF documents",
    icon: Download,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    href: "/file-tools/extract-text",
    features: ["OCR support", "Format preservation", "Quick extraction"]
  }
];

export default function FileToolsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-foreground mb-4">File Tools</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Powerful file manipulation tools to convert, compress, merge, and extract content from your documents and images.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fileTools.map((tool) => {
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

      <div className="mt-16 bg-blue-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Why Use Our File Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-blue-600">🔒</span>
            </div>
            <h3 className="font-semibold mb-2">Secure Processing</h3>
            <p className="text-sm text-muted-foreground">All files are processed locally in your browser. We never store your files.</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-blue-600">⚡</span>
            </div>
            <h3 className="font-semibold mb-2">Lightning Fast</h3>
            <p className="text-sm text-muted-foreground">Optimized algorithms ensure quick processing even for large files.</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-blue-600">🎯</span>
            </div>
            <h3 className="font-semibold mb-2">High Quality</h3>
            <p className="text-sm text-muted-foreground">Maintain the original quality and formatting of your files.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
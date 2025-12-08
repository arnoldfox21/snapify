import Link from "next/link";
import { ArrowLeft, Instagram, ShoppingBag, PlayCircle, Video } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const socialMediaTools = [
  {
    title: "Instagram Video Downloader",
    description: "Download Instagram videos without login - fast and private",
    icon: Instagram,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    href: "/social-media/instagram-downloader",
    features: ["No login required", "High quality download", "Private processing"]
  },
  {
    title: "Xiaohongshu Downloader",
    description: "Download content from Xiaohongshu (Little Red Book)",
    icon: ShoppingBag,
    color: "text-red-600",
    bgColor: "bg-red-50",
    href: "/social-media/xiaohongshu-downloader",
    features: ["Images & videos", "High quality", "Multiple formats"]
  },
  {
    title: "Douyin Downloader",
    description: "Download Douyin videos without watermark",
    icon: PlayCircle,
    color: "text-black",
    bgColor: "bg-black/10",
    href: "/social-media/douyin-downloader",
    features: ["Watermark removed", "Original quality", "Fast processing"]
  },
  {
    title: "SnackVideo Downloader",
    description: "Download SnackVideo videos without watermark",
    icon: Video,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    href: "/social-media/snackvideo-downloader",
    features: ["No watermark", "HD quality", "Fast download"]
  }
];

export default function SocialMediaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-foreground mb-4">Social Media Tools</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Download and manage social media content with our privacy-focused tools that work without requiring login.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {socialMediaTools.map((tool) => {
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

      <div className="mt-16 bg-pink-50 dark:bg-pink-900 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Why Use Our Social Media Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-pink-100 dark:bg-pink-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-pink-600">🔒</span>
            </div>
            <h3 className="font-semibold mb-2">Privacy First</h3>
            <p className="text-sm text-muted-foreground">No login required. Your data is processed locally in your browser.</p>
          </div>
          <div className="text-center">
            <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-pink-600">⚡</span>
            </div>
            <h3 className="font-semibold mb-2">Lightning Fast</h3>
            <p className="text-sm text-muted-foreground">Download content instantly without any delays or waiting times.</p>
          </div>
          <div className="text-center">
            <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-pink-600">🎯</span>
            </div>
            <h3 className="font-semibold mb-2">High Quality</h3>
            <p className="text-sm text-muted-foreground">Get the highest quality downloads and original content resolution.</p>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <span className="text-yellow-600 text-xl">⚠️</span>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Important Notice</h3>
            <p className="text-sm text-foreground">
              Please respect copyright and only download content that you have the right to access.
              These tools are provided for personal use and educational purposes only.
              Always give credit to original creators and respect intellectual property rights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
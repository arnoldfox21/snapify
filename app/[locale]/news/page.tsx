import Link from "next/link";
import { ArrowLeft, Calendar, FileText, Zap, MessageCircle, TrendingUp, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewsPage() {
  const newsItems = [
    {
      id: 1,
      title: "Introducing Snapify 2.0: Major Update with 5 New Tools",
      excerpt: "We're excited to announce the biggest update to Snapify yet! This release includes new file compression tools, enhanced text processing, and improved user experience across all platforms.",
      category: "Product Update",
      date: "November 28, 2024",
      readTime: "5 min read",
      featured: true,
      tags: ["Update", "New Features", "Announcement"]
    },
    {
      id: 2,
      title: "Top 10 Productivity Tools That Changed How We Work in 2024",
      excerpt: "Discover the most innovative digital tools that transformed productivity this year. From AI-powered text processing to seamless file conversions, these tools are setting new standards for efficiency.",
      category: "Industry News",
      date: "November 25, 2024",
      readTime: "8 min read",
      featured: true,
      tags: ["Productivity", "Tools", "2024 Trends"]
    },
    {
      id: 3,
      title: "How Developers Can Save 10+ Hours Per Week with Our New Code Tools",
      excerpt: "Learn about time-saving techniques using our developer toolkit. From JSON formatting to hash generation, these tools are designed to streamline your development workflow and eliminate repetitive tasks.",
      category: "Tips & Tricks",
      date: "November 20, 2024",
      readTime: "6 min read",
      featured: false,
      tags: ["Development", "Productivity", "Tips"]
    },
    {
      id: 4,
      title: "Privacy First: Understanding Browser-Based Processing",
      excerpt: "Deep dive into why local, browser-based processing is the future of online tools. Learn about the security benefits, privacy advantages, and how Snapify keeps your data safe.",
      category: "Security",
      date: "November 15, 2024",
      readTime: "7 min read",
      featured: false,
      tags: ["Privacy", "Security", "Browser Tools"]
    },
    {
      id: 5,
      title: "User Success Story: How Sarah Cut Her Document Processing Time by 80%",
      excerpt: "Meet Sarah, a content creator who transformed her workflow using Snapify's file tools. From PDF conversions to text extraction, discover how she saved hours every week and improved her productivity.",
      category: "User Stories",
      date: "November 10, 2024",
      readTime: "4 min read",
      featured: false,
      tags: ["Success Story", "Productivity", "Case Study"]
    },
    {
      id: 6,
      title: "Quick Guide: Converting Social Media Content for Different Platforms",
      excerpt: "Master the art of content repurposing. This comprehensive guide shows you how to adapt your content for Instagram, TikTok, YouTube, and other platforms using our social media tools.",
      category: "Tutorial",
      date: "November 5, 2024",
      readTime: "9 min read",
      featured: false,
      tags: ["Tutorial", "Social Media", "Content Creation"]
    }
  ];

  const categories = [
    { name: "All", color: "text-gray-600" },
    { name: "Product Update", color: "text-blue-600" },
    { name: "Tips & Tricks", color: "text-green-600" },
    { name: "Security", color: "text-red-600" },
    { name: "Industry News", color: "text-purple-600" }
  ];

  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.name === category);
    return cat ? cat.color : "text-gray-600";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            News & <span className="text-blue-600">Updates</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Stay updated with the latest features, tips, and insights from the Snapify team.
            Discover how our tools are changing the way people work online.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant="outline"
                size="sm"
                className="hover:bg-gray-100"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured News */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            Featured Stories
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredNews.map((item) => (
              <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="aspect-video bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <FileText className="h-16 w-16 text-white opacity-50" />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-3 ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors mb-3">
                        {item.title}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed mb-4">
                    {item.excerpt}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {item.readTime}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button className="group-hover:bg-blue-600" asChild>
                      <Link href={`/news/${item.id}`}>
                        Read More
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Latest News */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3">
            <Zap className="h-8 w-8 text-green-600" />
            Latest Updates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularNews.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors mb-3 line-clamp-2">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.readTime}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="group-hover:bg-blue-600" asChild>
                      <Link href={`/news/${item.id}`}>
                        Read More
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardContent className="text-center py-12">
            <div className="flex justify-center mb-6">
              <MessageCircle className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Stay in the Loop
            </h2>
            <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
              Get the latest updates, tips, and exclusive features delivered straight to your inbox.
              Join thousands of users who trust Snapify for their daily digital tasks.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex gap-4 mb-6">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Button size="lg">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-600 text-center">
                We respect your privacy. Unsubscribe at any time. No spam, ever.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Want to Share Your Story?
          </h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Have you saved time or improved your workflow using Snapify? We'd love to hear your story!
            Share your experience and help others discover how our tools can make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">
                Share Your Story
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">
                Learn About Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
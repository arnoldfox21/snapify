import Link from "next/link";
import { ArrowLeft, Users, Target, Shield, Zap, Code, FileText, Share2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process your files and data instantly with our optimized algorithms and cloud-based infrastructure."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "All processing happens locally in your browser. We never store or have access to your data."
    },
    {
      icon: Users,
      title: "User Friendly",
      description: "Intuitive interface designed for everyone, from beginners to professionals."
    },
    {
      icon: Code,
      title: "Developer Focused",
      description: "Built with developers in mind, featuring tools that solve real-world coding challenges."
    },
    {
      icon: Award,
      title: "Professional Quality",
      description: "Enterprise-grade tools with consistent results and reliable performance."
    },
    {
      icon: Target,
      title: "Multi-Purpose",
      description: "Comprehensive suite covering file management, text processing, and social media needs."
    }
  ];

  const stats = [
    { number: "15+", label: "Professional Tools" },
    { number: "100K+", label: "Happy Users" },
    { number: "1M+", label: "Files Processed" },
    { number: "99.9%", label: "Uptime" }
  ];

  const tools = [
    { icon: FileText, category: "File Tools", count: 5, color: "text-blue-600" },
    { icon: Code, category: "Text & SEO", count: 5, color: "text-green-600" },
    { icon: Code, category: "Developer", count: 5, color: "text-purple-600" },
    { icon: Share2, category: "Social Media", count: 3, color: "text-pink-600" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            About <span className="text-blue-600">Snapify</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Your comprehensive online toolkit for file management, text processing, development, and social media optimization.
            We provide powerful, secure, and easy-to-use tools that respect your privacy.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Why Choose Snapify?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Tools Overview */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Tool Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-gray-100 rounded-full">
                        <Icon className={`h-8 w-8 ${tool.color}`} />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{tool.category}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{tool.count} Professional Tools</p>
                    <Button variant="outline" asChild className="w-full">
                      <Link href={`/${tool.category.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}>
                        Explore Tools
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-background rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Our Mission</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Empowering Digital Productivity</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Snapify was created with a simple mission: to provide everyone with the tools they need to work
                  more efficiently in the digital world. Whether you`re a developer, content creator, or casual user,
                  our tools are designed to save you time and simplify complex tasks.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that powerful tools should be accessible to everyone. That`s why we`ve made Snapify
                  completely free, with no hidden costs or premium features. All our tools work directly in your browser,
                  ensuring your privacy and security.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Always Free</h4>
                    <p className="text-sm text-muted-foreground">No subscriptions, no hidden fees, no premium tiers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Privacy Focused</h4>
                    <p className="text-sm text-muted-foreground">Your data never leaves your browser.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Continuously Improving</h4>
                    <p className="text-sm text-muted-foreground">Regular updates with new features and improvements.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust Snapify for their daily digital tasks.
            Explore our tools and discover how we can help you work more efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/file-tools">
                Start Using Tools
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
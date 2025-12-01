import Link from "next/link";
import { FileText, Hash, Code, ArrowRight, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TOOL_CATEGORIES } from "@/lib/constants";

const featuredTools = [
  {
    title: "100% Free",
    description: "All our tools are completely free with no hidden costs",
    icon: Shield
  },
  {
    title: "Fast & Secure",
    description: "Lightning fast processing with complete data privacy",
    icon: FileText
  },
  {
    title: "Privacy First",
    description: "Your files are processed locally and never stored on our servers",
    icon: Code
  },
  {
    title: "Professional Quality",
    description: "Enterprise-grade tools with consistent results and reliable performance",
    icon: Hash
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Snapify</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Your one-stop destination for powerful online tools. Convert files, optimize content,
            boost productivity, and manage social media - all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link href="/file-tools">
                Explore All Tools
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {TOOL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const tools = category.tools.slice(0, 3); // Show only 3 tools per category
            return (
              <Card key={category.title} className="group hover:shadow-xl transition-all duration-500">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-lg ${category.bgColor}`}>
                      <Icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {tools.map((tool) => (
                      <li key={tool} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-gray-200 rounded-full mr-3"></div>
                        <div className="flex-1">
                          <div className="font-medium">{tool}</div>
                          <div className="text-xs text-gray-500">•</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-center">
                    <Button size="lg" className="text-lg px-8 py-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                      <Link href={category.href}>
                        Explore All Tools
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Snapify?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTools.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {(() => {
                    const Icon = feature.icon;
                    return <Icon className={`h-8 w-8 ${feature.icon === Shield ? 'text-green-600' : feature.icon === FileText ? 'text-blue-600' : feature.icon === Hash ? 'text-purple-600' : 'text-pink-600'}`} />;
                  })()}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardContent className="text-center py-12">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-blue-100 rounded-full">
                <FileText className="h-16 w-16 text-blue-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Stay Updated
            </h2>
            <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
              Get the latest features, tips, and insights from the Snapify team delivered straight to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex gap-4 justify-center">
                <Button size="lg" className="group-hover:bg-primary/80 group-hover:text-primary transition-colors">
                  Subscribe to Newsletter
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

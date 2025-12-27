import Link from "next/link";
import { ArrowLeft, HelpCircle, MessageCircle, Mail, Search, Settings, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
  {
    question: "Are Snapify tools really free?",
    answer: "Yes! All our tools are completely free with no hidden costs, subscriptions, or premium tiers. You can use any tool without creating an account or providing payment information.",
    icon: Settings,
    category: "General"
  },
  {
    question: "Is my data secure when using Snapify?",
    answer: "Absolutely. Most of our tools process data directly in your browser using JavaScript. This means your files and information never leave your device or get sent to our servers.",
    icon: Shield,
    category: "Privacy & Security"
  },
  {
    question: "Can I use Snapify for commercial purposes?",
    answer: "Yes, all our tools are available for both personal and commercial use. However, please respect copyright laws and only download content that you have the right to access.",
    icon: Users,
    category: "Usage"
  },
  {
    question: "How can I suggest new features or report bugs?",
    answer: "We welcome feedback! You can suggest new features through our contact page or report bugs via the same channel. We regularly update our tools based on user feedback.",
    icon: MessageCircle,
    category: "Feedback"
  },
  {
    question: "What browsers are supported?",
    answer: "Snapify works best on modern browsers including Chrome, Firefox, Safari, Edge, and Opera. Some features may have limited functionality in older browsers.",
    icon: Search,
    category: "Technical"
  },
  {
    question: "Do I need to create an account?",
    answer: "No, you don't need to create an account to use our tools. However, creating an account allows you to save preferences and access additional features in the future.",
    icon: Users,
    category: "Account"
  }
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6 hover:bg-slate-200 dark:hover:bg-slate-800">
            <Link href="/" className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <HelpCircle className="h-12 w-12 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
            Find answers to common questions about Snapify tools and services.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {['General', 'Privacy & Security', 'Usage', 'Feedback', 'Technical', 'Account'].map((category) => {
            const categoryFaqs = faqs.filter(faq => faq.category === category);

            return (
              <Card key={category} className="hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl text-gray-900 dark:text-gray-100">
                    {categoryFaqs.length > 0 && categoryFaqs[0].icon && (
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        {(() => {
                          const IconComponent = categoryFaqs[0].icon;
                          return <IconComponent className="h-6 w-6 text-blue-600 dark:text-blue-400" />;
                        })()}
                      </div>
                    )}
                    <span>{category}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {categoryFaqs.map((faq, index) => (
                      <div key={index} className="border-b border-gray-100 dark:border-slate-800/50 pb-6 last:border-0 last:pb-0">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex-shrink-0">
                            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2"></div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                              {faq.question}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact for More Help */}
        <div className="text-center mt-16">
          <Card className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 max-w-2xl mx-auto border-slate-200 dark:border-slate-800">
            <CardContent className="text-center py-12">
              <div className="flex justify-center mb-8">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Mail className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Can&apos;t find what you&apos;re looking for?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Our support team is here to help you with any questions or concerns.
                Don&apos;t hesitate to reach out if you need assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-500">
                  <Link href="/contact">
                    Contact Support
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                  <Link href="/about">
                    Learn More
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Resources */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
            Additional Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <Settings className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span>Documentation</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Learn how to use each tool with our comprehensive documentation.
                </p>
                <Button variant="outline" className="w-full border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                  View Documentation
                </Button>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Search className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span>Tutorials</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Step-by-step guides for using our tools effectively.
                </p>
                <Button variant="outline" className="w-full border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                  View Tutorials
                </Button>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <MessageCircle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span>Blog</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Tips, tricks, and best practices for maximizing productivity.
                </p>
                <Button variant="outline" className="w-full border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                  Read Blog
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
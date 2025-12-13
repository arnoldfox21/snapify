import Link from "next/link";
import { ArrowLeft, Cookie, Shield, Eye, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const cookieSections = [
  {
    title: "Essential Cookies",
    description: "These cookies are necessary for the website to function properly and provide you with the basic features.",
    cookies: [
      {
        name: "Authentication",
        description: "Keeps you logged in and remembers your preferences for convenience.",
        necessity: "Essential"
      },
      {
        name: "Security",
        description: "Helps protect your account and maintain security of your information.",
        necessity: "Essential"
      },
      {
        name: "Session Management",
        description: "Maintains your login state across different pages of our website.",
        necessity: "Essential"
      }
    ]
  },
  {
    title: "Analytics & Performance",
    description: "These cookies help us understand how visitors interact with our website, allowing us to improve performance and user experience.",
    cookies: [
      {
        name: "Google Analytics",
        description: "Tracks website usage and behavior to help us improve our services.",
        necessity: "Optional"
      },
      {
        name: "Performance",
        description: "Monitors website performance and helps identify technical issues.",
        necessity: "Optional"
      }
    ]
  },
  {
    title: "Functional Cookies",
    description: "These cookies enhance your experience with personalized content and improved website functionality.",
    cookies: [
      {
        name: "Preferences",
        description: "Remembers your settings and preferences for future visits.",
        necessity: "Optional"
      },
      {
        name: "Language",
        description: "Stores your preferred language and regional settings.",
        necessity: "Optional"
      },
      {
        name: "Personalization",
        description: "Helps provide content that is relevant to your interests and location.",
        necessity: "Optional"
      }
    ]
  },
  {
    title: "Advertising & Marketing",
    description: "These cookies are used to deliver relevant advertisements and promotional content.",
    cookies: [
      {
        name: "Advertising Cookies",
        description: "Used to display ads that may be relevant to your interests.",
        necessity: "Optional"
      },
      {
        name: "Social Media",
        description: "Enables integration with social media platforms for sharing and marketing.",
        necessity: "Optional"
      }
    ]
  }
];

export default function CookiePolicyPage() {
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

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-orange-100 rounded-full">
              <Cookie className="h-12 w-12 text-orange-600" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Cookie Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Learn how Snapify uses cookies and similar technologies to provide you with a better experience.
          </p>
        </div>

        {/* Cookie Sections */}
        <div className="space-y-8 mb-16">
          {cookieSections.map((section, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <Cookie className="h-6 w-6 text-orange-600" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {section.description}
                </p>

                {section.cookies.length > 0 && (
                  <div className="space-y-4">
                    {section.cookies.map((cookie, cookieIndex) => (
                      <div key={cookieIndex} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-2">{cookie.name}</h3>
                          <p className="text-sm text-gray-600 leading-relaxed">{cookie.description}</p>
                          <div className="flex items-center gap-2 mt-3">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              cookie.necessity === 'Essential'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {cookie.necessity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cookie Management */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Managing Your Cookie Preferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  Browser Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">
                  Most browsers allow you to control cookie preferences through their settings. You can:
                </p>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-3">
                    <Eye className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Block or allow third-party cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Eye className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Clear cookies when you close the browser</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Set cookie expiration times</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  Your Rights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">
                  You have the right to:
                </p>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Know what cookies are being used</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Control which cookies are stored</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Request deletion of your data</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Cookie Timeline */}
        <div className="bg-blue-50 rounded-xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Our Cookie Policy Updates
          </h2>
          <p className="text-gray-700 mb-6 text-center">
            We may update this cookie policy from time to time to reflect changes in our practices, legal requirements, or the technologies we use.
          </p>
          <div className="flex items-center justify-center space-x-8">
            <Button asChild>
              <Link href="/news">
                View Updates
              </Link>
            </Button>
            <Button asChild>
              <Link href="/contact">
                <AlertCircle className="mr-2 h-4 w-4" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="bg-yellow-50 border-yellow-200 rounded-xl p-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Notice</h3>
              <p className="text-gray-700 leading-relaxed">
                This cookie policy is designed to be transparent and easy to understand. However, please note that:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0 mt-1"></span>
                  <span>We use cookies to improve your experience, not to track you across different websites.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0 mt-1"></span>
                  <span>Some third-party services integrated with our platform may have their own cookie policies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0 mt-1"></span>
                  <span>You can control cookie preferences through your browser settings.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            Last updated: December 1, 2024
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/privacy">
                <Shield className="mr-2 h-4 w-4" />
                Privacy Policy
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/terms">
                Read Terms
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
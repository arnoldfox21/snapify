import Link from "next/link";
import { ArrowLeft, Search, FileText, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const common404s = [
  {
    code: 404,
    title: "Page Not Found",
    description: "The page you are looking for doesn't exist.",
    icon: Search,
    action: "Try searching for content using our tools"
  },
  {
    code: 408,
    title: "Tool Not Available",
    description: "This specific tool is currently under development.",
    icon: FileText,
    action: "Check out our other amazing tools"
  },
  {
    code: 500,
    title: "Server Error",
    description: "Something went wrong on our end. Please try again later.",
    icon: RefreshCw,
    action: "Refresh the page and try again"
  }
];

export default function NotFoundPage() {
  const error = common404s[0]; // Default to 404 page not found

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center">
          <div className="flex justify-center mb-12">
            <div className="p-8 bg-red-100 rounded-full mb-8">
              <AlertCircle className="h-16 w-16 text-red-600" />
            </div>
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Oops! {error.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {error.description}
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              What can you do?
            </h2>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="flex-1">
                  <Button size="lg" variant="outline" asChild className="w-full mb-4 md:mb-0">
                    <Link href="/file-tools">
                      Explore File Tools
                    </Link>
                  </Button>
                </div>
                <div className="flex-1">
                  <Button size="lg" variant="outline" asChild className="w-full mb-4 md:mb-0">
                    <Link href="/text-seo">
                      Try Text & SEO Tools
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="flex-1">
                  <Button size="lg" variant="outline" asChild className="w-full mb-4 md:mb-0">
                    <Link href="/developer">
                      Try Developer Tools
                    </Link>
                  </Button>
                </div>
                <div className="flex-1">
                  <Button size="lg" variant="outline" asChild className="w-full mb-4 md:mb-0">
                    <Link href="/social-media">
                      Try Social Media Tools
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Need specific help?
              </h3>
              <p className="text-gray-700 mb-6">
                Our support team is here to help you with any questions about our tools or services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Contact Support
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/faq">
                    <Search className="mr-2 h-4 w-4" />
                    Browse FAQ
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {error.action}
              </h3>
              <p className="text-gray-700">
                If you believe this is an error, please try refreshing the page or contact our support team.
              </p>
              <div className="flex justify-center">
                <Button size="lg" onClick={() => window.location.reload()}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {error.action}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
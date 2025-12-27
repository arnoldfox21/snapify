import Link from "next/link";
import { ArrowLeft, FileText, Users, AlertCircle, Shield, Scale, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  const lastUpdated = "December 1, 2024";

  const termsSections = [
    {
      icon: Users,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using Snapify, you accept and agree to be bound by the terms and conditions of this agreement.",
        "If you do not agree to abide by the terms of this agreement, you must not access or use the services.",
        "Snapify reserves the right to modify these terms at any time, and your continued use constitutes acceptance of any changes.",
        "It is your responsibility to review these terms periodically for changes."
      ]
    },
    {
      icon: Shield,
      title: "Service Description",
      content: [
        "Snapify provides a collection of online tools for file management, text processing, development utilities, and social media operations.",
        "Our services operate primarily as client-side applications, processing data directly in your web browser.",
        "We may offer free and paid versions of certain features, subject to change without notice.",
        "Snapify reserves the right to modify, suspend, or discontinue any aspect of the services at any time."
      ]
    },
    {
      icon: Scale,
      title: "User Responsibilities",
      content: [
        "You must be at least 13 years old to use our services, or older if required by law in your jurisdiction.",
        "You are responsible for maintaining the confidentiality of your account credentials and all activities that occur under your account.",
        "You agree not to use our services for any illegal or unauthorized purposes.",
        "You must not attempt to gain unauthorized access to our systems, interfere with service operation, or upload malicious content.",
        "You agree to comply with all applicable laws and regulations when using our services.",
        "You are responsible for obtaining and maintaining all necessary equipment and internet connections required to use our services."
      ]
    },
    {
      icon: AlertCircle,
      title: "Prohibited Activities",
      content: [
        "Using our services to violate any applicable laws or regulations",
        "Infringing on intellectual property rights of others",
        "Uploading, distributing, or transmitting viruses, malware, or other harmful code",
        "Attempting to disable or overwhelm our infrastructure (DoS attacks)",
        "Harvesting or collecting information about other users without their consent",
        "Impersonating any person or entity or misrepresenting your affiliation",
        "Using automated tools to access our services in ways that exceed normal usage patterns",
        "Violating the privacy or rights of any third party",
        "Engaging in fraudulent or deceptive practices"
      ]
    },
    {
      icon: FileText,
      title: "Content and Intellectual Property",
      content: [
        "You retain ownership of all content you create, upload, or process using our services.",
        "Snapify does not claim ownership of your user-generated content except as explicitly stated.",
        "You grant Snapify a non-exclusive, worldwide, royalty-free license to use, modify, and distribute content you submit for the purpose of providing and improving our services.",
        "We may use aggregated, anonymized data from service usage to improve our offerings.",
        "You represent that you have the right to grant these licenses and that doing so does not violate any third-party rights.",
        "Snapify respects intellectual property rights and requires users to do the same."
      ]
    },
    {
      icon: Clock,
      title: "Service Availability and Support",
      content: [
        "We strive to maintain high service availability but do not guarantee uninterrupted access.",
        "Snapify may perform maintenance or updates that temporarily affect service availability.",
        "We provide support through documented channels and respond to inquiries in a timely manner.",
        "Service availability may be affected by factors beyond our reasonable control.",
        "We do not guarantee that our services will meet your specific requirements or operate error-free.",
        "Periodic service updates may introduce new features, modify existing functionality, or address security concerns."
      ]
    }
  ];

  const limitations = [
    {
      title: "Disclaimer of Warranties",
      content: "Snapify provides services 'as is' without warranties of any kind, whether express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement."
    },
    {
      title: "Limitation of Liability",
      content: "To the maximum extent permitted by law, Snapify shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our services."
    },
    {
      title: "Indemnification",
      content: "You agree to indemnify and hold harmless Snapify and its affiliates from any claims, damages, or expenses arising from your use of services or violation of these terms."
    },
    {
      title: "Service Level",
      content: "We do not guarantee specific performance levels, uptime percentages, or response times for our services."
    },
    {
      title: "Third-Party Services",
      content: "Snapify may include links to third-party services or integrate with external platforms. We are not responsible for the content or practices of third-party services."
    }
  ];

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
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <FileText className="h-12 w-12 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Terms of Service
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-4">
            These terms govern your use of Snapify's services. By using our platform, you agree to follow these rules and guidelines.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: {lastUpdated}
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8 mb-16">
          {termsSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl text-gray-900 dark:text-gray-100">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Limitations */}
        <Card className="bg-orange-50/50 dark:bg-orange-950/10 border-orange-200 dark:border-orange-900/30 mb-16">
          <CardHeader>
            <CardTitle className="text-2xl text-center mb-8 text-orange-800 dark:text-orange-200">
              Service Limitations and Disclaimers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {limitations.map((limitation, index) => (
                <div key={index} className="p-6 bg-white dark:bg-slate-900/50 rounded-lg border border-orange-200 dark:border-orange-900/30">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">{limitation.title}</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{limitation.content}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-slate-200 dark:border-slate-800">
          <CardContent className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Questions About These Terms?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service, please don't hesitate to contact us.
              We're here to help clarify any concerns you may have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-500">
                <Link href="/contact">
                  Contact Support
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                <Link href="/privacy">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy Policy
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            By continuing to use Snapify, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
}
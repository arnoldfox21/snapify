import Link from "next/link";
import { ArrowLeft, Shield, Eye, Database, Lock, Users, Globe, AlertCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  const lastUpdated = "December 1, 2024";

  const privacySections = [
    {
      icon: Shield,
      title: "Data Collection",
      content: [
        "Snapify operates primarily as a client-side application. Most of our tools process files and data directly in your web browser.",
        "We do not collect, store, or transmit your personal files, documents, or sensitive information unless explicitly stated.",
        "For some tools, we may collect basic usage analytics to improve our services, but this data is anonymized and cannot be linked to individual users."
      ]
    },
    {
      icon: Eye,
      title: "Information We Collect",
      content: [
        "Browser-generated information: We may automatically collect certain technical information from your browser, such as your browser type, operating system, and IP address (anonymized).",
        "Usage data: We collect information about how you interact with our tools, such as which features you use most frequently, to help us improve our services.",
        "Error reports: When you encounter technical issues, we may collect error logs to help diagnose and fix problems.",
        "Optional information: If you choose to contact us, we will collect the information you provide, such as your name and email address."
      ]
    },
    {
      icon: Database,
      title: "How We Use Information",
      content: [
        "To provide and maintain our services: We use the collected information to operate, maintain, and improve Snapify.",
        "To improve user experience: Usage data helps us understand which features are most valuable and how users interact with our tools.",
        "For support and communication: If you contact us, we use your information to respond to your inquiries and provide support.",
        "For security and compliance: We may use information to detect and prevent fraudulent activities and comply with legal obligations.",
        "For analytics: We use aggregated, anonymized data to understand usage patterns and make informed decisions about feature development."
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "Local processing: Most file operations happen directly in your browser without being sent to our servers.",
        "Secure connections: When data is transmitted to our servers, it is encrypted using industry-standard SSL/TLS protocols.",
        "Access controls: We implement strict access controls and authentication mechanisms to protect stored information.",
        "Regular security updates: We regularly review and update our security practices to address emerging threats.",
        "Third-party services: We use reputable third-party services that maintain strong security standards."
      ]
    },
    {
      icon: Users,
      title: "Third-Party Sharing",
      content: [
        "We do not sell, rent, or trade your personal information to third parties.",
        "We may share information with service providers who perform functions on our behalf, such as hosting or analytics services.",
        "We may disclose information if required by law, court order, or government request.",
        "We may share aggregated, anonymized data that cannot be linked to individual users for research or marketing purposes.",
        "In the event of a business transfer, your information may be transferred as part of the assets."
      ]
    },
    {
      icon: Globe,
      title: "International Users",
      content: [
        "Snapify is designed to be accessible globally. Some of our services may be hosted in different countries.",
        "If you're located outside the United States, please be aware that your information may be transferred to and processed in the United States.",
        "We comply with applicable international data protection laws and regulations.",
        "For users in the European Union, we comply with GDPR requirements.",
        "For users in California, we comply with CCPA requirements."
      ]
    }
  ];

  const userRights = [
    {
      title: "Access and Correction",
      description: "You have the right to access and correct personal information we hold about you. Contact us to exercise this right."
    },
    {
      title: "Data Deletion",
      description: "You can request deletion of your personal information, subject to legal and legitimate business requirements."
    },
    {
      title: "Portability",
      description: "You have the right to receive a copy of your personal information in a structured, machine-readable format."
    },
    {
      title: "Opt-out",
      description: "You can opt out of certain data collection practices, such as analytics tracking through your browser settings."
    },
    {
      title: "Complaints",
      description: "If you believe we have violated your privacy rights, you have the right to file a complaint with the appropriate authority."
    }
  ];

  const policyChanges = [
    "We may update this privacy policy from time to time to reflect changes in our practices or applicable law.",
    "Material changes will be communicated through prominent notices on our website or via direct communication.",
    "We encourage you to review this policy periodically to stay informed about how we protect your information.",
    "Continued use of our services after changes constitutes acceptance of the updated policy.",
    "If you disagree with any changes, you should stop using our services."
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
              <Shield className="h-12 w-12 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-4">
            Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: {lastUpdated}
          </p>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-8 mb-16">
          {privacySections.map((section, index) => {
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

        {/* User Rights */}
        <Card className="mb-16 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-2xl text-center mb-8 text-gray-900 dark:text-gray-100">Your Privacy Rights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userRights.map((right, index) => (
                <div key={index} className="p-6 border border-gray-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">{right.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{right.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Policy Changes */}
        <Card className="mb-16 border-orange-200 dark:border-orange-900/30 bg-orange-50/50 dark:bg-orange-950/10">
          <CardHeader>
            <CardTitle className="text-2xl text-center mb-8 flex items-center justify-center gap-3 text-gray-900 dark:text-gray-100">
              <AlertCircle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              Policy Changes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {policyChanges.map((change, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-600 dark:bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{change}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-slate-200 dark:border-slate-800">
          <CardContent className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Questions About Privacy?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              If you have any questions about this privacy policy or how we handle your data, please don`t hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-500">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200">
                <Link href="mailto:privacy@snapify.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Privacy Team
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            By using Snapify, you acknowledge that you have read and understood this privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
}
import Link from "next/link";
import { ArrowLeft, Code, Key, Hash, Shield, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const developerTools = [
  {
    title: "JSON Formatter",
    description: "Format and validate JSON data with syntax highlighting",
    icon: Code,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    href: "/developer/json-formatter",
    features: ["Syntax validation", "Pretty printing", "Minify JSON"]
  },
  {
    title: "Base64 Encode/Decode",
    description: "Encode and decode text using Base64 encoding",
    icon: Key,
    color: "text-green-600",
    bgColor: "bg-green-50",
    href: "/developer/base64",
    features: ["Encode to Base64", "Decode from Base64", "Binary support"]
  },
  {
    title: "UUID Generator",
    description: "Generate unique UUIDs for your applications",
    icon: Hash,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    href: "/developer/uuid-generator",
    features: ["Multiple versions", "Bulk generation", "Copy to clipboard"]
  },
  {
    title: "Hash Generator",
    description: "Generate MD5, SHA256, and other hash values",
    icon: Shield,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    href: "/developer/hash-generator",
    features: ["MD5, SHA1, SHA256", "Text & file hashing", "Compare hashes"]
  },
  {
    title: "JWT Decoder",
    description: "Decode and verify JSON Web Tokens",
    icon: Users,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    href: "/developer/jwt-decoder",
    features: ["Header & payload", "Signature verification", "Token validation"]
  }
];

export default function DeveloperPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-foreground mb-4">Developer Tools</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Essential utilities for developers and programmers to format, encode, validate, and process code and data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {developerTools.map((tool) => {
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

      <div className="mt-16 bg-purple-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Why Use Our Developer Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-purple-600">⚡</span>
            </div>
            <h3 className="font-semibold mb-2">Fast & Efficient</h3>
            <p className="text-sm text-muted-foreground">Lightning fast processing for all your development needs.</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-purple-600">🛡️</span>
            </div>
            <h3 className="font-semibold mb-2">Secure & Private</h3>
            <p className="text-sm text-muted-foreground">All processing happens in your browser, keeping your data secure.</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-purple-600">🎯</span>
            </div>
            <h3 className="font-semibold mb-2">Developer Friendly</h3>
            <p className="text-sm text-muted-foreground">Built by developers, for developers with practical workflows in mind.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
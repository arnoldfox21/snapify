import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Zap, Shield, Smartphone, Globe, Download } from "lucide-react";

interface FeatureCardProps {
  features?: string[];
}

export function FeatureCard({ features }: FeatureCardProps) {
  const defaultFeatures = [
    "No Login Required",
    "Fast & Free",
    "High Quality Downloads",
    "Unlimited Downloads",
    "Secure & Private",
    "Works on All Devices"
  ];

  const displayFeatures = features || defaultFeatures;

  const getIcon = (index: number) => {
    const icons = [
      <Shield key="shield" className="h-5 w-5 text-green-500" />,
      <Zap key="zap" className="h-5 w-5 text-yellow-500" />,
      <Check key="check" className="h-5 w-5 text-blue-500" />,
      <Download key="download" className="h-5 w-5 text-purple-500" />,
      <Shield key="lock" className="h-5 w-5 text-red-500" />,
      <Smartphone key="phone" className="h-5 w-5 text-indigo-500" />
    ];
    return icons[index % icons.length];
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-500" />
          Best Features
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.isArray(displayFeatures) && displayFeatures.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="shrink-0">
                {getIcon(index)}
              </div>
              <span className="text-sm font-medium">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

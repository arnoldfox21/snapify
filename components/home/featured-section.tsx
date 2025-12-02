import { FEATURED_TOOLS } from "@/lib/constants";
import { Shield, FileText, Hash } from "lucide-react";

export default function FeaturedSection() {
  return (
    <div className="bg-background rounded-2xl shadow-xl p-8 mb-16">
      <h2 className="text-3xl font-bold text-center text-foreground mb-12">
        Why Choose Snapify?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {FEATURED_TOOLS.map((feature, index) => (
          <div key={index} className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <feature.icon
                className={`h-8 w-8 ${
                  feature.icon === Shield
                    ? "text-green-600"
                    : feature.icon === FileText
                    ? "text-blue-600"
                    : feature.icon === Hash
                    ? "text-purple-600"
                    : "text-pink-600"
                }`}
              />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {feature.title}
            </h3>
            <p className="text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

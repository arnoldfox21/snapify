import { FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NewsletterSection() {
  return (
    <Card className="bg-linear-to-r from-blue-50 to-purple-50">
      <CardContent className="text-center py-12">
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-blue-100 rounded-full">
            <FileText className="h-16 w-16 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Stay Updated</h2>
        <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
          Get the latest features, tips, and insights from the Snapify team
          delivered straight to your inbox.
        </p>
        <div className="max-w-md mx-auto">
          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              className="group-hover:bg-primary/80 group-hover:text-primary transition-colors"
            >
              Subscribe to Newsletter
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

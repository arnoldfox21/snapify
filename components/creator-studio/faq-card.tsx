import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCardProps {
  platform: string;
  faqs?: FAQItem[];
}

export function FAQCard({ platform, faqs }: FAQCardProps) {
  const defaultFAQs: FAQItem[] = [
    {
      question: `Is it free to download from ${platform}?`,
      answer: "Yes, our tool is 100% free to use. You can download as many videos/photos as you want without any cost."
    },
    {
      question: "Do I need to install any software?",
      answer: "No, you don't need to install any software or extensions. Our tool works entirely online in your browser."
    },
    {
      question: "Where are the files saved?",
      answer: "Files are usually saved in the 'Downloads' folder on your device, or wherever your browser is set to save files."
    },
    {
      question: "Is it safe to use?",
      answer: "Yes, it is completely safe. We do not store any of your data or downloaded files on our servers."
    }
  ];

  const displayFAQs = faqs || defaultFAQs;

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5" />
          Frequently Asked Questions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {displayFAQs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InstructionStep {
  step: number;
  title: string;
  description: string;
}

interface InstructionCardProps {
  platform: string;
  steps?: InstructionStep[];
}

export function InstructionCard({ platform, steps }: InstructionCardProps) {
  const defaultSteps: InstructionStep[] = [
    {
      step: 1,
      title: "Copy URL",
      description: `Find the ${platform} video or photo you want to download and copy its link.`
    },
    {
      step: 2,
      title: "Paste Link",
      description: "Paste the link into the input field above and click the Generate button."
    },
    {
      step: 3,
      title: "Download",
      description: "Wait for the process to finish, then click the Download button to save your file."
    }
  ];

  const displaySteps = steps || defaultSteps;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>How to Download from {platform}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {displaySteps.map((item) => (
            <div key={item.step} className="flex gap-4 group">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {item.step}
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">{item.title}</div>
                <div className="text-sm text-muted-foreground leading-relaxed">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { Image as ImageIcon, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";
import { toast } from "sonner";

export default function VisualCaptionGeneratorPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [language, setLanguage] = useState("English");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const mutation = useMutation({
    mutationFn: (data: FormData) => aiService.generateVisualCaption(data)
  });

  const handleGenerate = () => {
    if (!selectedFile) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);
    formData.append("language", language);

    mutation.mutate(formData);
  };

  const inputComponent = (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="image">Upload Image</Label>
        <div className="flex items-center justify-center w-full">
          <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 dark:hover:bg-gray-800 dark:bg-gray-700 border-gray-300 dark:border-gray-600">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Preview" className="h-52 object-contain rounded-md" />
              ) : (
                <>
                  <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                  <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 20MB)</p>
                </>
              )}
            </div>
            <Input id="image-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          </label>
        </div>
      </div>

      <LanguageSelector value={language} onValueChange={setLanguage} />

      <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
        Note: This tool analyzes text within the image (OCR) to generate relevant captions.
      </div>
    </div>
  );

  return (
    <AiToolLayout
      title="Visual Caption"
      description="Upload an image to generate a matching caption based on its content (Text Analysis)."
      icon={ImageIcon}
      iconColor="text-indigo-600"
      iconBgColor="bg-indigo-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}

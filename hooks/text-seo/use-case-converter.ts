import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface CaseConversionResult {
  success: boolean;
  message: string;
  originalText: string;
  convertedText: string;
  conversionType: string;
}

interface CaseConversionVariables {
  text: string;
  conversionType: 'uppercase' | 'lowercase' | 'titlecase' | 'sentencecase' | 'camelcase' | 'snakecase' | 'kebabcase';
}

export function useCaseConverter() {
  return useMutation<CaseConversionResult, Error, CaseConversionVariables>({
    mutationFn: async ({ text, conversionType }: CaseConversionVariables) => {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('type', conversionType);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.seo.caseConverter}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Case conversion failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Text case converted successfully!');
    },
    onError: (error) => {
      console.error('Case conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Case conversion failed');
      } else {
        toast.error('Case conversion failed');
      }
    },
  });
}
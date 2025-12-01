import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface JsonFormattingResult {
  success: boolean;
  message: string;
  originalText: string;
  formattedText: string;
  isValidJson: boolean;
  minifiedText?: string;
}

interface JsonFormattingVariables {
  text: string;
  indentSize?: number;
  formatType: 'format' | 'minify' | 'validate';
}

export function useJsonFormatter() {
  return useMutation<JsonFormattingResult, Error, JsonFormattingVariables>({
    mutationFn: async ({ text, indentSize = 2, formatType }: JsonFormattingVariables) => {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('indentSize', indentSize.toString());
      formData.append('formatType', formatType);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.developer.jsonFormatter}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'JSON formatting failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'JSON processed successfully!');
    },
    onError: (error) => {
      console.error('JSON formatting error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'JSON formatting failed');
      } else {
        toast.error('JSON formatting failed');
      }
    },
  });
}
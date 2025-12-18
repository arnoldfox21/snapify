import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINTS } from "@/lib/constants";
import api from "@/lib/api";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

interface GenerateRegexParams {
    description: string;
    targetLanguage: string;
    explanationLanguage: string;
    token: string;
}


interface BackendResponse {
    pattern?: string;
    regex?: string;
    explanation: string;
}

interface RegexResult {
    regex: string;
    explanation: string;
}

export const useRegexGenerator = () => {
    const { t } = useTranslation('regex-generator');

    return useMutation({
        mutationFn: async (data: GenerateRegexParams): Promise<RegexResult> => {
            const response = await api.request<BackendResponse | string>(API_ENDPOINTS.developer.regexGenerator, {
                method: 'POST',
                body: JSON.stringify(data)
            });

            let responseData: BackendResponse = response.data as BackendResponse;
            if (typeof response.data === 'string') {
                try {
                    const cleaned = response.data.replace(/```json\n|\n```|```/g, '');
                    responseData = JSON.parse(cleaned);
                } catch (e) {
                    return { regex: "", explanation: response.data };
                }
            }

            return {
                regex: responseData.pattern || responseData.regex || "",
                explanation: responseData.explanation || ""
            };
        },
        onError: (error) => {
            toast.error(error instanceof Error ? error.message : t('error.generation_failed'));
        }
    });
};

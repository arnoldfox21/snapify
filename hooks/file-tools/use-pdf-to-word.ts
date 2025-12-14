import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as pdfjsLib from 'pdfjs-dist';
import JSZip from 'jszip';

// Configure worker
// Using a fixed version or trying to use the one from the package if possible, 
// but CDN is safer for Next.js client-side dynamic loading issues.
pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

interface PdfToWordResult {
  success: boolean;
  message: string;
  filename: string;
  wordCount: number;
  pageCount: number;
  data: Blob;
}

interface PdfToWordVariables {
  file: File;
}

import { useTranslation } from "react-i18next";

export function usePdfToWord() {
  const { t } = useTranslation('pdf-to-word');

  return useMutation<PdfToWordResult, Error, PdfToWordVariables>({
    mutationFn: async ({ file }: PdfToWordVariables) => {
      // ... keep existing logic ...
      const arrayBuffer = await file.arrayBuffer();

      // Load PDF
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      const numPages = pdf.numPages;
      let fullText = '';

      // Extract text from all pages
      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        fullText += pageText + '\n\n';
      }

      const wordCount = fullText.split(/\s+/).length;

      // Create Word document using JSZip
      const zip = new JSZip();

      zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`);
      zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`);

      const sanitizedText = (fullText || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
      // removed substring 10000 limit, let's keep all text if possible, or limit if performance issues. backend had limit. I'll keep it unbounded for now or match backend if memory is concern. Backend limit might have been arbitrary.

      zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">${sanitizedText}</w:t></w:r></w:p></w:body></w:document>`);

      const content = await zip.generateAsync({ type: 'blob' });

      const filename = `${file.name.replace(/\.pdf$/i, '')}_converted.docx`;

      return {
        success: true,
        message: 'PDF converted to Word successfully',
        filename: filename,
        wordCount: wordCount,
        pageCount: numPages,
        data: content
      };
    },
    onSuccess: (data) => {
      toast.success(t('toasts.success') || data.message || 'PDF converted to Word successfully!');
    },
    onError: (error) => {
      console.error('PDF to Word conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || t('toasts.conversion_failed') || 'PDF to Word conversion failed');
      } else {
        toast.error(t('toasts.conversion_failed') || 'PDF to Word conversion failed');
      }
    },
  });
}
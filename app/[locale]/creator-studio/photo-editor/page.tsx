import initTranslations from "@/app/i18n";
import PhotoEditorClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const { t } = await initTranslations(locale, ['common']);

    return {
        title: t('tool_details.photo_editor.title'),
        description: t('tool_details.photo_editor.description'),
        openGraph: {
            title: t('tool_details.photo_editor.title'),
            description: t('tool_details.photo_editor.description'),
            type: 'website',
        },
    };
}

export default function PhotoEditorPage() {
    return <PhotoEditorClient />;
}

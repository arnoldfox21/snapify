import initTranslations from "@/app/i18n";
import VideoEditorClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const { t } = await initTranslations(locale, ['common']);

    return {
        title: t('tool_details.video_editor.title', 'Video Editor'),
        description: t('tool_details.video_editor.description', 'Create and edit amazing videos with Snapify\'s advanced video editor.'),
        openGraph: {
            title: t('tool_details.video_editor.title', 'Video Editor'),
            description: t('tool_details.video_editor.description', 'Create and edit amazing videos with Snapify\'s advanced video editor.'),
            type: 'website',
        },
    };
}

export default function VideoEditorPage() {
    return <VideoEditorClient />;
}

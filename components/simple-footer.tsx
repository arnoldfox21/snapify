"use client";

import { useConfig } from "@/components/providers/config-provider";
import { useTranslation } from "react-i18next";

export default function SimpleFooter() {
    const { texts, config } = useConfig();
    const siteName = config.site_settings?.site_name || "Snapify";
    const { t } = useTranslation();

    return (
        <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto py-8 px-6 lg:px-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <p>
                        {texts['footer_copyright'] || `© ${new Date().getFullYear()} ${siteName}. ${t('footer.rights')}`}
                    </p>
                    <div className="flex items-center gap-6">

                    </div>
                </div>
            </div>
        </footer>
    );
}

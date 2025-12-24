"use client";

import { useEffect, useState } from "react";
import { BlogPostPreview } from "@/components/blog/BlogPostPreview";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Loader2 } from "lucide-react";

export default function AdminPreviewPage() {
    const router = useRouter();
    const [postData, setPostData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load data from localStorage
        try {
            const storedData = localStorage.getItem("adminBlogPreview");
            if (storedData) {
                setPostData(JSON.parse(storedData));
            }
        } catch (e) {
            console.error("Failed to load preview data", e);
        } finally {
            setIsLoading(false);
        }
    }, []);

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!postData) {
        return (
            <div className="flex flex-col h-screen items-center justify-center gap-4">
                <p className="text-xl font-medium text-muted-foreground">No preview data found.</p>
                <Button onClick={() => window.close()}>Close Preview</Button>
            </div>
        );
    }

    return (
        <div>
            <div className="fixed bottom-6 right-6 z-50 flex gap-4">
                <Button variant="secondary" className="shadow-lg" onClick={() => window.close()}>
                    Close Preview
                </Button>
            </div>
            <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 px-4 py-2 text-center text-sm font-medium">
                Preview Mode - This content is not published yet.
            </div>
            <BlogPostPreview
                post={postData.post}
                categories={postData.allCategories}
            />
        </div>
    );
}

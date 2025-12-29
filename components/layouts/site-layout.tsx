"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SimpleFooter from "@/components/simple-footer";



export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.match(/^\/(?:[a-zA-Z-]{2,}\/)?admin/);

  // Check if current path is one of the tool sections that needs a simple footer
  const isToolPage = pathname?.match(/^\/(?:[a-zA-Z-]{2,}\/)?(file-tools|developer|text-seo|creator-studio)/);
  const isPhotoEditor = pathname?.includes("/creator-studio/photo-editor");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className={`flex flex-col min-h-[100dvh] ${isPhotoEditor ? 'h-[100dvh] overflow-hidden' : ''}`}>
      <Header />

      <main className={`flex-1 relative w-full ${isPhotoEditor ? 'h-full' : 'pb-20 md:pb-0'}`}>
        {children}
      </main>
      {!isPhotoEditor && (isToolPage ? <SimpleFooter /> : <Footer />)}
    </div>
  );
}

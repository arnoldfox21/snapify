import Navigation from "./navigation";
import { BottomNav } from "./bottom-nav";
import { PwaInstallBanner } from "./pwa-install-banner";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isPhotoEditor = pathname?.includes("/creator-studio/photo-editor");
  const isVideoEditor = pathname?.includes("/creator-studio/video-editor");

  return (
    <>
      <Navigation />
      {!isPhotoEditor && !isVideoEditor && <PwaInstallBanner />}
      {!isPhotoEditor && !isVideoEditor && <BottomNav />}
    </>
  );
}
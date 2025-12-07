import Navigation from "./navigation";
import { BottomNav } from "./bottom-nav";
import { PwaInstallBanner } from "./pwa-install-banner";

export default function Header() {
  return (
    <>
      <Navigation />
      <PwaInstallBanner />
      <BottomNav />
    </>
  );
}
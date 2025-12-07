export default function AdminFooter() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} Snapify Admin Panel. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          v2.0.0
        </p>
      </div>
    </footer>
  );
}

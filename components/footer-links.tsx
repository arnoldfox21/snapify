"use client";

import Link from "next/link";

// Footer link component for consistent styling
interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

function FooterLink({ href, children, className = "" }: FooterLinkProps) {
  return (
    <Link
      href={href}
      className={`
        text-sm
        text-muted-foreground
        hover:text-foreground
        transition-colors
        ${className}
      `.trim()}
    >
      {children}
    </Link>
  );
}

export default FooterLink;
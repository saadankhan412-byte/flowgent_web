import type { ReactNode, MouseEvent } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

/**
 * Navigates to a homepage section from anywhere on the site.
 * On the homepage it scrolls smoothly; on any other route it
 * navigates to "/" with the section hash.
 */
export function SectionLink({
  section,
  className,
  onClick,
  children,
}: {
  section: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!isHome) return;
    const el = document.getElementById(section);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${section}`);
    }
  };

  return (
    <Link to="/" hash={section} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

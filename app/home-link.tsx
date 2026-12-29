"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** The logo. On the homepage itself, it goes back to the top. */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      {...props}
      href="/"
      onClick={(event) => {
        const newTab =
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (pathname !== "/" || newTab) {
          return;
        }
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");
        window.scrollTo({
          top: 0,
          behavior: still.matches ? "instant" : "smooth",
        });
      }}
    />
  );
}

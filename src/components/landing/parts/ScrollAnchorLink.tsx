"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Button, type ButtonProps } from "@mui/material";
import { useCallback } from "react";

interface ScrollAnchorLinkProps
  extends Omit<ButtonProps, "onClick" | "href"> {
  /** id of the target element to scroll to. */
  targetId: string;
  /** Offset in pixels from the top of the viewport (e.g. header height). */
  offset?: number;
}

/**
 * Button that smoothly scrolls to a section by id. Used for the
 * hero secondary CTA "使い方を見る" → #demo. Falls back to native
 * jump hash if the user prefers reduced motion.
 */
export function ScrollAnchorLink({
  targetId,
  offset = 80,
  children,
  ...rest
}: ScrollAnchorLinkProps) {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top =
        target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduceMotion ? "auto" : "smooth",
      });
      // Update the hash without re-triggering a jump.
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `#${targetId}`);
      }
    },
    [offset, targetId],
  );

  return (
    <Button
      {...rest}
      href={`#${targetId}`}
      onClick={handleClick}
      endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />}
    >
      {children}
    </Button>
  );
}

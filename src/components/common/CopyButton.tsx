"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import { Button, type ButtonProps, Tooltip } from "@mui/material";
import { useState } from "react";

import { useLocale } from "@/lib/i18n";

interface CopyButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  value: string;
  label?: string;
  copiedMessage?: string;
  /**
   * If provided, the button renders nothing while disabled and
   * shows a tooltip explaining why. Useful when the value to
   * copy is empty.
   */
  disabledHint?: string;
}

export function CopyButton({
  value,
  label,
  copiedMessage,
  disabledHint,
  ...buttonProps
}: CopyButtonProps) {
  const { messages } = useLocale();
  const [copied, setCopied] = useState(false);

  const isDisabled = !value;
  const tooltipTitle = isDisabled
    ? (disabledHint ?? "")
    : copied
      ? (copiedMessage ?? messages.common.copied)
      : "";

  const handleClick = async () => {
    if (isDisabled) return;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      } else {
        // Fallback for older browsers / non-secure contexts.
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Silent: the user can retry.
    }
  };

  return (
    <Tooltip title={tooltipTitle} arrow disableHoverListener={!tooltipTitle}>
      <span>
        <Button
          {...buttonProps}
          onClick={handleClick}
          disabled={isDisabled}
          color={copied ? "success" : "primary"}
          startIcon={
            copied ? <CheckRoundedIcon /> : <ContentCopyRoundedIcon />
          }
        >
          {label ?? messages.common.copy}
        </Button>
      </span>
    </Tooltip>
  );
}

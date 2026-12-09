import { Box, Stack, Typography } from "@mui/material";

type LogoVariant = "full" | "icon";
type LogoColorMode = "light" | "dark";
type ResponsiveLogoSize = number | Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number>>;

interface MeruQuickLogoProps {
  variant?: LogoVariant;
  size?: ResponsiveLogoSize;
  colorMode?: LogoColorMode;
}

export function MeruQuickLogo({
  variant = "full",
  size = 40,
  colorMode = "dark",
}: MeruQuickLogoProps) {
  const wordmarkSize =
    typeof size === "number"
      ? `${Math.max(16, Math.round(size * 0.55))}px`
      : { xs: "1.125rem", sm: "1.3125rem", lg: "1.5rem" };

  return (
    <Stack
      direction="row"
      spacing={{ xs: 1, sm: 1.25 }}
      sx={{ alignItems: "center", flexShrink: 0, minWidth: 0 }}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          width: size,
          height: size,
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          borderRadius: "50%",
          color: "#FFFFFF",
          background:
            "radial-gradient(circle at 34% 22%, #B681FF 0%, #8A46FF 42%, #6232EE 72%, #4920C8 100%)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow:
            colorMode === "dark"
              ? "inset 0 1px 1px rgba(255,255,255,0.25), 0 7px 20px rgba(112,62,246,0.34)"
              : "inset 0 1px 1px rgba(255,255,255,0.3), 0 6px 18px rgba(91,48,214,0.24)",
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 64 64"
          focusable="false"
          sx={{ width: "70%", height: "70%", overflow: "visible" }}
        >
          <path
            d="M12 13.5 32 30.6 52 13.5v37.2l-10-7.9V30.1L32 38.8 22 30.1v12.7l-10 7.9Z"
            fill="currentColor"
          />
          <path d="M12 13.5 32 30.6 22 39.2 12 30.7Z" fill="#F1EDFF" opacity="0.92" />
          <path d="m52 13.5-20 17.1 10 8.6 10-8.5Z" fill="#FFFFFF" opacity="0.78" />
          <path d="m22 30.1 10 8.7 10-8.7v5.6L32 44.4 22 35.7Z" fill="#D9CBFF" opacity="0.76" />
        </Box>
      </Box>

      {variant === "full" ? (
        <Typography
          component="span"
          sx={{
            color: colorMode === "dark" ? "#F7F3FF" : "#151225",
            fontSize: wordmarkSize,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            whiteSpace: "nowrap",
            textShadow: colorMode === "dark" ? "0 1px 12px rgba(0,0,0,0.22)" : "none",
          }}
        >
          メルQuick
        </Typography>
      ) : null}
    </Stack>
  );
}

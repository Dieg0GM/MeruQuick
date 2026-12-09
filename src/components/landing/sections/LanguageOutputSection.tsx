"use client";

import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

import { CopyButton } from "@/components/common/CopyButton";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const OUTPUT_SAMPLES = [
  {
    code: "JA",
    label: "日本語",
    file: "switch-listing.ja.txt",
    title: "Nintendo Switch 有機ELモデル ホワイト 本体一式【美品】",
    body: "動作確認済み・初期化済みです。画面には保護フィルムを貼って使用していたため目立つ傷はありません。Joy-Con・ドック・ACアダプターなど純正付属品すべて揃っています。",
    tags: ["#NintendoSwitch", "#有機ELモデル", "#任天堂", "#美品"],
  },
  {
    code: "EN",
    label: "English",
    file: "switch-listing.en.txt",
    title: "Nintendo Switch OLED White Complete Boxed Set [Near Mint]",
    body: "Tested and factory reset. Screen protector applied since day one with no visible scratches. Includes original dock, Joy-Con pair, grip, straps, and AC adapter.",
    tags: ["#NintendoSwitch", "#SwitchOLED", "#CompleteSet", "#NearMint"],
  },
  {
    code: "ZH",
    label: "中文 (简体)",
    file: "switch-listing.zh.txt",
    title: "任天堂 Switch OLED 白色 全套包装【成色极佳】",
    body: "已测试功能正常并恢复出厂设置。屏幕自购入起即贴膜，无明显划痕。包含原装底座、手柄、握把及电源线等全套原装配件。",
    tags: ["#任天堂Switch", "#OLED版", "#日版主机", "#成色佳"],
  },
  {
    code: "KO",
    label: "한국어",
    file: "switch-listing.ko.txt",
    title: "닌텐도 스위치 OLED 화이트 풀박스 [상태 최상]",
    body: "정상 작동 확인 및 초기화 완료되었습니다. 액정 보호필름 부착 상태로 사용해 눈에 띄는 흠집이 없습니다. 정품 독, 조이콘, 어댑터 모두 포함되어 있습니다.",
    tags: ["#닌텐도스위치", "#스위치OLED", "#풀박스", "#상태최상"],
  },
  {
    code: "ES",
    label: "Español",
    file: "switch-listing.es.txt",
    title: "Nintendo Switch OLED Blanca Caja Completa [Muy buen estado]",
    body: "Probada y restablecida de fábrica. Pantalla protegida desde el primer día sin marcas visibles. Incluye dock original, Joy-Con, soporte y adaptador de corriente.",
    tags: ["#NintendoSwitch", "#SwitchOLED", "#Completa", "#BuenEstado"],
  },
] as const;

/**
 * Section 6 — Interactive 5-language output switcher (replaces Rollway's
 * 5-SDK code switcher). Shows real copy-ready output per language.
 */
export function LanguageOutputSection() {
  const { messages } = useLocale();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sample = OUTPUT_SAMPLES[selectedIndex] ?? OUTPUT_SAMPLES[0]!;
  const copyPayload = `${sample.title}\n\n${sample.body}\n\n${sample.tags.join(" ")}`;

  return (
    <FramedSection id="languages" theme="light" borderTop>
      <Stack
        spacing={2}
        sx={{
          alignItems: { xs: "flex-start", md: "center" },
          textAlign: { xs: "left", md: "center" },
          maxWidth: 740,
          mx: "auto",
          mb: { xs: 4, md: 5 },
        }}
      >
        <WordReveal
          text={messages.rollway.langSwitcherTitle}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
            color: rw.text,
          }}
        />
        <Typography sx={{ color: rw.textSecondary, fontSize: "1rem", lineHeight: 1.55 }}>
          {messages.rollway.langSwitcherSubtitle}
        </Typography>
      </Stack>

      {/* 5-column horizontal tab bar: compact codes on mobile, full labels on sm+ */}
      <Box
        role="tablist"
        aria-label="Output language samples"
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          borderTop: `1px solid ${rw.hairline}`,
          borderLeft: `1px solid ${rw.hairline}`,
          borderRight: `1px solid ${rw.hairline}`,
        }}
      >
        {OUTPUT_SAMPLES.map((item, idx) => {
          const active = idx === selectedIndex;
          return (
            <ButtonBase
              key={item.code}
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedIndex(idx)}
              sx={{
                py: 1.75,
                px: 1,
                borderRight: idx < OUTPUT_SAMPLES.length - 1 ? `1px solid ${rw.hairline}` : "none",
                borderBottom: active ? `2px solid ${rw.cyan}` : `1px solid ${rw.hairline}`,
                bgcolor: active ? rw.paper : rw.paperAlt,
                color: active ? rw.text : rw.textMuted,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.25,
                "&:hover": { color: rw.text, bgcolor: rw.paper },
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.75rem",
                  fontWeight: active ? 600 : 500,
                  letterSpacing: "0.08em",
                  color: active ? rw.cyanText : "inherit",
                }}
              >
                {item.code}
              </Typography>
              <Typography
                sx={{
                  display: { xs: "none", sm: "block" },
                  fontSize: "0.8125rem",
                  fontWeight: active ? 500 : 400,
                }}
              >
                {item.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>

      {/* Cyan dotted frame containing product photo + dark output terminal */}
      <Box
        sx={{
          bgcolor: rw.ice,
          backgroundImage: rw.dotGridInk,
          backgroundSize: "10px 10px",
          border: `1px solid ${rw.hairline}`,
          borderTop: "none",
          p: { xs: 2, sm: 3.5 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.72fr 1.28fr" },
            gap: { xs: 2, sm: 3 },
            alignItems: "stretch",
          }}
        >
          {/* Product reference card */}
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 210, lg: 300 },
              border: `1px solid ${rw.ink}`,
              bgcolor: rw.paper,
              overflow: "hidden",
            }}
          >
            <Image
              src="/products/switch.webp"
              alt="Nintendo Switch OLED"
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              style={{ objectFit: "cover" }}
            />
            <Box
              sx={{
                position: "absolute",
                left: 12,
                bottom: 12,
                px: 1,
                py: 0.5,
                bgcolor: rw.ink,
                color: rw.cyan,
                fontFamily: fontStacks.mono,
                fontSize: "0.625rem",
                letterSpacing: "0.08em",
              }}
            >
              INPUT · SWITCH.WEBP
            </Box>
          </Box>

          {/* Dark listing terminal */}
          <Stack
            spacing={2.5}
            sx={{
              bgcolor: rw.ink,
              color: "#FFFFFF",
              border: `1px solid ${rw.ink}`,
              p: { xs: 2.5, sm: 3.5 },
              justifyContent: "space-between",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                pb: 1.5,
                borderBottom: `1px solid ${rw.hairlineDark}`,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.06em",
                  color: rw.cyan,
                }}
              >
                {sample.file}
              </Typography>
              <CopyButton
                value={copyPayload}
                size="small"
                variant="outlined"
                sx={{
                  minHeight: 30,
                  borderColor: rw.hairlineDark,
                  color: "#FFFFFF",
                  bgcolor: "transparent",
                  "&:hover": { borderColor: rw.cyan, color: rw.cyan, bgcolor: "transparent" },
                }}
              />
            </Stack>

            <Stack spacing={1.5}>
              <Box>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted, mb: 0.5 }}>
                  TITLE
                </Typography>
                <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: "#FFFFFF" }}>
                  {sample.title}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted, mb: 0.5 }}>
                  DESCRIPTION
                </Typography>
                <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.6, color: rw.onDarkSecondary }}>
                  {sample.body}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 0.75 }}>
              {sample.tags.map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    px: 1,
                    py: 0.375,
                    border: `1px solid rgba(31, 209, 249, 0.35)`,
                    color: rw.cyan,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                  }}
                >
                  {tag}
                </Box>
              ))}
            </Stack>
          </Stack>
        </Box>
      </Box>

      <Typography
        sx={{
          mt: 2,
          fontFamily: fontStacks.mono,
          fontSize: "0.75rem",
          color: rw.textMuted,
          textAlign: { xs: "left", md: "center" },
        }}
      >
        {messages.rollway.langSwitcherNote}
      </Typography>
    </FramedSection>
  );
}

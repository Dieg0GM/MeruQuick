"use client";

import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import { CopyButton } from "@/components/common/CopyButton";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ScrollReveal } from "@/components/landing/parts/MotionPrimitives";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const OUTPUT_SAMPLES = [
  {
    code: "JA",
    label: "日本語",
    file: "switch-oled.ja.txt",
    price: "¥34,800",
    title: "Nintendo Switch 有機ELモデル ホワイト 本体一式【美品】",
    body: "動作確認済み・初期化済みです。購入時から画面保護フィルムを貼って使用していたため目立つ傷はありません。Joy-Con・ドック・ACアダプターなど純正付属品すべて揃っています。",
    tags: ["#NintendoSwitch", "#有機ELモデル", "#任天堂", "#美品"],
  },
  {
    code: "EN",
    label: "English",
    file: "switch-oled.en.txt",
    price: "¥34,800",
    title: "Nintendo Switch OLED White Complete Boxed Set [Near Mint]",
    body: "Tested and factory reset. Screen protector applied since day one with no visible scratches. Includes original dock, Joy-Con pair, grip, straps, and AC adapter.",
    tags: ["#NintendoSwitch", "#SwitchOLED", "#CompleteSet", "#NearMint"],
  },
  {
    code: "ZH",
    label: "中文 (简体)",
    file: "switch-oled.zh.txt",
    price: "¥34,800",
    title: "任天堂 Switch OLED 白色 全套包装【成色极佳】",
    body: "已测试功能正常并恢复出厂设置。屏幕自购入起即贴膜，无明显划痕。包含原装底座、手柄、握把及电源线等全套原装配件。",
    tags: ["#任天堂Switch", "#OLED版", "#日版主机", "#成色佳"],
  },
  {
    code: "KO",
    label: "한국어",
    file: "switch-oled.ko.txt",
    price: "¥34,800",
    title: "닌텐도 스위치 OLED 화이트 풀박스 [상태 최상]",
    body: "정상 작동 확인 및 초기화 완료되었습니다. 액정 보호필름 부착 상태로 사용해 눈에 띄는 흠집이 없습니다. 정품 독, 조이콘, 어댑터 모두 포함되어 있습니다.",
    tags: ["#닌텐도스위치", "#스위치OLED", "#풀박스", "#상태최상"],
  },
  {
    code: "ES",
    label: "Español",
    file: "switch-oled.es.txt",
    price: "¥34,800",
    title: "Nintendo Switch OLED Blanca Caja Completa [Muy buen estado]",
    body: "Probada y restablecida de fábrica. Pantalla protegida desde el primer día sin marcas visibles. Incluye dock original, Joy-Con, soporte y adaptador de corriente.",
    tags: ["#NintendoSwitch", "#SwitchOLED", "#Completa", "#BuenEstado"],
  },
] as const;

/**
 * Section 6 — Interactive 5-language output switcher matching Rollway
 * Sec 6: electric cyan dotted frame with seamless photo + dark terminal.
 */
export function LanguageOutputSection() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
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
          text={messages.rollway.langTitleLead}
          mutedText={messages.rollway.langTitleMuted}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
          }}
        />
        <Typography sx={{ color: rw.textSecondary, fontSize: "1rem", lineHeight: 1.55 }}>
          {messages.rollway.langSwitcherSubtitle}
        </Typography>
      </Stack>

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
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                "&:hover": { color: rw.text, bgcolor: rw.paper },
              }}
            >
              <Box
                sx={{
                  px: 0.75,
                  py: 0.25,
                  bgcolor: active ? rw.ink : rw.hairline,
                  color: active ? rw.cyan : rw.textSecondary,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                }}
              >
                {item.code}
              </Box>
              <Typography
                sx={{
                  display: { xs: "none", sm: "block" },
                  fontSize: "0.875rem",
                  fontWeight: active ? 500 : 400,
                }}
              >
                {item.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>

      <ScrollReveal>
        {/* Electric cyan dotted stage with seamless photo + dark terminal */}
        <Box
          sx={{
            bgcolor: rw.cyan,
            backgroundImage: rw.dotGridInk,
            backgroundSize: "10px 10px",
            border: `1px solid ${rw.hairline}`,
            borderTop: "none",
            p: { xs: 1.5, sm: 3 },
          }}
        >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.85fr 1.15fr" },
            gap: 0,
            border: `1px solid ${rw.ink}`,
            bgcolor: rw.ink,
          }}
        >
          {/* Left: Photorealistic studio handheld console */}
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 220, lg: 350 },
              bgcolor: rw.canvas,
              overflow: "hidden",
            }}
          >
            <Image
              src="/showcase/switch-oled.webp"
              alt="White Handheld Gaming Console Set"
              fill
              loading="eager"
              unoptimized
              sizes="(max-width: 1024px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </Box>

          {/* Right: Dark listing terminal */}
          <Stack
            sx={{
              bgcolor: "#060A14",
              color: "#FFFFFF",
              borderTop: { xs: `1px solid ${rw.hairlineDark}`, lg: "none" },
              borderLeft: { xs: "none", lg: `1px solid ${rw.hairlineDark}` },
              justifyContent: "space-between",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                px: { xs: 2, sm: 3 },
                py: 1.5,
                borderBottom: `1px solid ${rw.hairlineDark}`,
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Stack direction="row" spacing={0.625}>
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.28)" }} />
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.2)" }} />
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.12)" }} />
                </Stack>
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    letterSpacing: "0.06em",
                    color: rw.onDarkMuted,
                  }}
                >
                  {sample.file}
                </Typography>
              </Stack>

              <CopyButton
                value={copyPayload}
                size="small"
                variant="outlined"
                sx={{
                  minHeight: 30,
                  borderColor: rw.hairlineDark,
                  color: "#FFFFFF !important",
                  bgcolor: "transparent",
                  "&:hover": { borderColor: rw.cyan, color: `${rw.cyan} !important`, bgcolor: "transparent" },
                }}
              />
            </Stack>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sample.code}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: rw.ease }}
                style={{ flexGrow: 1, display: "flex" }}
              >
                <Stack spacing={2} sx={{ p: { xs: 2.5, sm: 3.5 }, flexGrow: 1, justifyContent: "center" }}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", gap: 2 }}>
                <Box>
                  <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.cyan, mb: 0.5 }}>
                    TITLE · 34 / 40
                  </Typography>
                  <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: "#FFFFFF" }}>
                    {sample.title}
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.875rem", color: rw.mint, flexShrink: 0 }}>
                  {sample.price}
                </Typography>
              </Stack>

              <Box>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted, mb: 0.5 }}>
                  DESCRIPTION
                </Typography>
                <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.6, color: rw.onDarkSecondary }}>
                  {sample.body}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 0.75 }}>
                {sample.tags.map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      px: 1,
                      py: 0.375,
                      border: "1px solid rgba(31, 209, 249, 0.32)",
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
              </motion.div>
            </AnimatePresence>

            <Box
              sx={{
                px: { xs: 2, sm: 3 },
                py: 1.25,
                borderTop: `1px solid ${rw.hairlineDark}`,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                color: rw.onDarkMuted,
              }}
            >
              Generated in 820 ms · Native marketplace phrasing across 8 languages.
            </Box>
          </Stack>
        </Box>
      </Box>
      </ScrollReveal>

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

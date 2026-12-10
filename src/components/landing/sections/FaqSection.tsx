"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Accordion, AccordionDetails, AccordionSummary, Stack, Typography } from "@mui/material";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { StaggerContainer, StaggerItem } from "@/components/landing/parts/MotionPrimitives";
import { SectionEyebrow } from "@/components/landing/parts/SectionEyebrow";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 9b — Sharp hairline FAQ accordion with item 01 open by default.
 */
export function FaqSection() {
  const { messages } = useLocale();
  const items = [
    ["01", messages.home.advantage1Title, messages.home.advantage1Description],
    ["02", messages.home.advantage2Title, messages.home.advantage2Description],
    ["03", messages.home.advantage3Title, messages.home.advantage3Description],
    ["04", messages.rollway.faq4Question, messages.rollway.faq4Answer],
  ];

  return (
    <FramedSection id="faq" theme="light" borderTop>
      <Stack spacing={1.5} sx={{ maxWidth: 680, mb: { xs: 4, md: 6 } }}>
        <SectionEyebrow>{messages.rollway.faqEyebrow}</SectionEyebrow>
        <WordReveal
          text={messages.rollway.faqTitle}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
          }}
        />
      </Stack>

      <StaggerContainer stagger={0.07} sx={{ borderTop: `1px solid ${rw.hairline}` }}>
        {items.map(([num, question, answer], idx) => (
          <StaggerItem key={num}>
            <Accordion
              defaultExpanded={idx === 0}
              disableGutters
              elevation={0}
              sx={{
                bgcolor: rw.paper,
                color: rw.text,
                borderBottom: `1px solid ${rw.hairline}`,
                borderLeft: "2px solid transparent",
                borderRadius: "0 !important",
                boxShadow: "none",
                transition: `background-color 180ms ${rw.easeCss}, border-left-color 180ms ${rw.easeCss}`,
                "&:hover": {
                  bgcolor: "#FAFDFF",
                  borderLeftColor: rw.cyan,
                },
                "&.Mui-expanded": {
                  borderLeftColor: rw.cyan,
                },
                "&::before": { display: "none" },
                "& .MuiAccordionSummary-expandIconWrapper": {
                  transition: `transform 220ms ${rw.easeCss}, color 180ms ${rw.easeCss}`,
                },
                "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
                  transform: "rotate(45deg)",
                  color: rw.cyanText,
                },
              }}
            >
              <AccordionSummary
                expandIcon={<AddRoundedIcon sx={{ fontSize: 20, color: rw.text }} />}
                sx={{ px: { xs: 1, sm: 2 }, py: 1.5, minHeight: 68 }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontFamily: fontStacks.mono,
                      fontSize: "0.75rem",
                      letterSpacing: "0.08em",
                      color: rw.cyanText,
                    }}
                  >
                    {num}
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "1rem", md: "1.0625rem" }, fontWeight: 500 }}>
                    {question}
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails sx={{ px: { xs: 1, sm: 2 }, pl: { xs: 5, sm: 6.5 }, pt: 0, pb: 3 }}>
                <Typography sx={{ color: rw.textSecondary, fontSize: "0.9375rem", lineHeight: 1.6 }}>
                  {answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </FramedSection>
  );
}

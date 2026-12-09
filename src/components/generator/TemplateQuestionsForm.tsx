"use client";

import {
  Button,
  Divider,
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import {
  getTemplate,
  type TemplateId,
} from "@/lib/generator/descriptionTemplates";

function questionLabel(labelKey: string): string {
  const parts = labelKey.split(".");
  return parts[parts.length - 1] ?? labelKey;
}

interface TemplateQuestionsFormProps {
  templateId: TemplateId;
  answers: Record<string, string>;
  onAnswerChange: (questionId: string, value: string) => void;
  onApply: () => void;
  onCancel: () => void;
  disabled?: boolean;
}

export function TemplateQuestionsForm({
  templateId,
  answers,
  onAnswerChange,
  onApply,
  onCancel,
  disabled,
}: TemplateQuestionsFormProps) {
  const { messages } = useLocale();
  const template = getTemplate(templateId);

  if (!template) return null;

  return (
    <Stack spacing={2.5} sx={{ pt: 0.5 }}>
      <Divider />
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Typography
          variant="caption"
          sx={{ fontFamily: fontStacks.mono, fontWeight: 600, color: rw.cyanText, textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          {messages.generator.templateQuestionsLabel}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {messages.generator.templateQuestionsHint}
        </Typography>
      </Stack>

      {template.questions.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {messages.generator.templateNoQuestions}
        </Typography>
      ) : (
        <Stack spacing={2}>
          {template.questions.map((q) => (
            <FormControl key={q.id} fullWidth size="small">
              <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 500 }}>
                {questionLabel(q.labelKey)}
              </Typography>
              {q.options ? (
                <Select
                  value={answers[q.id] ?? ""}
                  onChange={(e) => onAnswerChange(q.id, e.target.value)}
                  displayEmpty
                  disabled={disabled}
                >
                  <MenuItem value="">
                    <Typography variant="body2" color="text.secondary">
                      {messages.generator.templateSelectOption}
                    </Typography>
                  </MenuItem>
                  {q.options.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                      {opt}
                    </MenuItem>
                  ))}
                </Select>
              ) : (
                <TextField
                  value={answers[q.id] ?? ""}
                  onChange={(e) => onAnswerChange(q.id, e.target.value)}
                  placeholder={q.placeholderKey ? questionLabel(q.placeholderKey) : undefined}
                  disabled={disabled}
                  size="small"
                  slotProps={{
                    htmlInput: { "aria-label": questionLabel(q.labelKey) },
                  }}
                />
              )}
            </FormControl>
          ))}
        </Stack>
      )}

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ pt: 0.5 }}>
        <Button
          variant="outlined"
          color="primary"
          size="small"
          onClick={onCancel}
          disabled={disabled}
          fullWidth
        >
          {messages.generator.templateCancel}
        </Button>
        <Button
          variant="contained"
          color="primary"
          size="small"
          onClick={onApply}
          disabled={disabled}
          fullWidth
        >
          {messages.generator.templateApply}
        </Button>
      </Stack>
    </Stack>
  );
}

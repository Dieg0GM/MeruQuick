/**
 * Shared types for the prompt builders. All four prompts
 * (analyze, generate, regenerate, translate) return the same
 * `ChatPrompt` shape so providers can plug in any chat
 * completion API.
 */
export interface ChatPrompt {
  /** System message: rules, role, output contract. */
  system: string;
  /** User message: inputs formatted for the model. */
  user: string;
}

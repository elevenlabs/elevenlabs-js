import * as core from '../../core';

export const CustomGuardrailConfigModel = {
  Gemini25FlashLite: 'gemini-2.5-flash-lite',
  Gemini25Flash: 'gemini-2.5-flash',
  Gemini31FlashLite: 'gemini-3.1-flash-lite',
  Gemini35Flash: 'gemini-3.5-flash',
  ClaudeHaiku45: 'claude-haiku-4-5',
  ClaudeSonnet46: 'claude-sonnet-4-6',
  Gpt54Nano: 'gpt-5.4-nano',
  Gpt54Mini: 'gpt-5.4-mini',
} as const;

export type CustomGuardrailConfigModel =
  (typeof CustomGuardrailConfigModel)[keyof typeof CustomGuardrailConfigModel];

export const customGuardrailConfigModel: core.serialization.Schema<
  any,
  CustomGuardrailConfigModel
> = core.serialization.enum_([
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
  'claude-haiku-4-5',
  'claude-sonnet-4-6',
  'gpt-5.4-nano',
  'gpt-5.4-mini',
]);

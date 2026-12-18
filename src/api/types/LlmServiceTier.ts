import * as core from '../../core';

export const LlmServiceTier = {
  Standard: 'standard',
  Fast: 'fast',
} as const;

export type LlmServiceTier = (typeof LlmServiceTier)[keyof typeof LlmServiceTier];

export const llmServiceTier: core.serialization.Schema<any, LlmServiceTier> =
  core.serialization.enum_(['standard', 'fast']);

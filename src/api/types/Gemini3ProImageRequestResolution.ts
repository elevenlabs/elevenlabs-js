import * as core from '../../core';

export const Gemini3ProImageRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type Gemini3ProImageRequestResolution =
  (typeof Gemini3ProImageRequestResolution)[keyof typeof Gemini3ProImageRequestResolution];

export const gemini3ProImageRequestResolution: core.serialization.Schema<
  any,
  Gemini3ProImageRequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);

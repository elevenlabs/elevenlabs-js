import * as core from '../../core';

export const Gemini31FlashImageRequestResolution = {
  FiveHundredTwelve: '512',
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type Gemini31FlashImageRequestResolution =
  (typeof Gemini31FlashImageRequestResolution)[keyof typeof Gemini31FlashImageRequestResolution];

export const gemini31FlashImageRequestResolution: core.serialization.Schema<
  any,
  Gemini31FlashImageRequestResolution
> = core.serialization.enum_(['512', '1K', '2K', '4K']);

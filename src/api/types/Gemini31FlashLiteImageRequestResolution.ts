import * as core from '../../core';

export const Gemini31FlashLiteImageRequestResolution = {
  OneK: '1K',
} as const;

export type Gemini31FlashLiteImageRequestResolution =
  (typeof Gemini31FlashLiteImageRequestResolution)[keyof typeof Gemini31FlashLiteImageRequestResolution];

export const gemini31FlashLiteImageRequestResolution: core.serialization.Schema<
  any,
  Gemini31FlashLiteImageRequestResolution
> = core.serialization.stringLiteral('1K');

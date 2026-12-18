import * as core from '../../core';

export const Gemini31FlashImageRequestModelId = {
  Gemini31FlashImage: 'gemini-3.1-flash-image',
} as const;

export type Gemini31FlashImageRequestModelId =
  (typeof Gemini31FlashImageRequestModelId)[keyof typeof Gemini31FlashImageRequestModelId];

export const gemini31FlashImageRequestModelId: core.serialization.Schema<
  any,
  Gemini31FlashImageRequestModelId
> = core.serialization.stringLiteral('gemini-3.1-flash-image');

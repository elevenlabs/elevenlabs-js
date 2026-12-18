import * as core from '../../core';

export const Gemini31FlashLiteImageRequestModelId = {
  Gemini31FlashLiteImage: 'gemini-3.1-flash-lite-image',
} as const;

export type Gemini31FlashLiteImageRequestModelId =
  (typeof Gemini31FlashLiteImageRequestModelId)[keyof typeof Gemini31FlashLiteImageRequestModelId];

export const gemini31FlashLiteImageRequestModelId: core.serialization.Schema<
  any,
  Gemini31FlashLiteImageRequestModelId
> = core.serialization.stringLiteral('gemini-3.1-flash-lite-image');

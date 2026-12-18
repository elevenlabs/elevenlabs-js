import * as core from '../../core';

export const Gemini25FlashImageRequestModelId = {
  Gemini25FlashImage: 'gemini-2.5-flash-image',
} as const;

export type Gemini25FlashImageRequestModelId =
  (typeof Gemini25FlashImageRequestModelId)[keyof typeof Gemini25FlashImageRequestModelId];

export const gemini25FlashImageRequestModelId: core.serialization.Schema<
  any,
  Gemini25FlashImageRequestModelId
> = core.serialization.stringLiteral('gemini-2.5-flash-image');

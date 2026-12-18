import * as core from '../../core';

export const Gemini3ProImageRequestModelId = {
  Gemini3ProImage: 'gemini-3-pro-image',
} as const;

export type Gemini3ProImageRequestModelId =
  (typeof Gemini3ProImageRequestModelId)[keyof typeof Gemini3ProImageRequestModelId];

export const gemini3ProImageRequestModelId: core.serialization.Schema<
  any,
  Gemini3ProImageRequestModelId
> = core.serialization.stringLiteral('gemini-3-pro-image');

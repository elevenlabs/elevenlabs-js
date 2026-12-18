import * as core from '../../core';

export const GptImage25SunburstRequestModelId = {
  GptImage25Sunburst: 'gpt-image-2.5-sunburst',
} as const;

export type GptImage25SunburstRequestModelId =
  (typeof GptImage25SunburstRequestModelId)[keyof typeof GptImage25SunburstRequestModelId];

export const gptImage25SunburstRequestModelId: core.serialization.Schema<
  any,
  GptImage25SunburstRequestModelId
> = core.serialization.stringLiteral('gpt-image-2.5-sunburst');

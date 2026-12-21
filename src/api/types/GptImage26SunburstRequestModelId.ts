import * as core from '../../core';

export const GptImage26SunburstRequestModelId = {
  GptImage26Sunburst: 'gpt-image-2.6-sunburst',
} as const;

export type GptImage26SunburstRequestModelId =
  (typeof GptImage26SunburstRequestModelId)[keyof typeof GptImage26SunburstRequestModelId];

export const gptImage26SunburstRequestModelId: core.serialization.Schema<
  any,
  GptImage26SunburstRequestModelId
> = core.serialization.stringLiteral('gpt-image-2.6-sunburst');

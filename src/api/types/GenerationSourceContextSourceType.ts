import * as core from '../../core';

export const GenerationSourceContextSourceType = {
  Generation: 'generation',
} as const;

export type GenerationSourceContextSourceType =
  (typeof GenerationSourceContextSourceType)[keyof typeof GenerationSourceContextSourceType];

export const generationSourceContextSourceType: core.serialization.Schema<
  any,
  GenerationSourceContextSourceType
> = core.serialization.stringLiteral('generation');

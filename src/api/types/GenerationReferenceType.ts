import * as core from '../../core';

export const GenerationReferenceType = {
  Generation: 'generation',
} as const;

export type GenerationReferenceType =
  (typeof GenerationReferenceType)[keyof typeof GenerationReferenceType];

export const generationReferenceType: core.serialization.Schema<any, GenerationReferenceType> =
  core.serialization.stringLiteral('generation');

import * as core from '../../core';

export const GenerationChunkOutputContextAdherence = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type GenerationChunkOutputContextAdherence =
  (typeof GenerationChunkOutputContextAdherence)[keyof typeof GenerationChunkOutputContextAdherence];

export const generationChunkOutputContextAdherence: core.serialization.Schema<
  any,
  GenerationChunkOutputContextAdherence
> = core.serialization.enum_(['low', 'medium', 'high']);

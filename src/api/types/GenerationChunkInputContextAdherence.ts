import * as core from '../../core';

export const GenerationChunkInputContextAdherence = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type GenerationChunkInputContextAdherence =
  (typeof GenerationChunkInputContextAdherence)[keyof typeof GenerationChunkInputContextAdherence];

export const generationChunkInputContextAdherence: core.serialization.Schema<
  any,
  GenerationChunkInputContextAdherence
> = core.serialization.enum_(['low', 'medium', 'high']);

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { generationChunkOutputContextAdherence } from '../../api/types/GenerationChunkOutputContextAdherence';

export const GenerationChunkOutputContextAdherence: core.serialization.Schema<
  GenerationChunkOutputContextAdherence.Raw,
  ElevenLabs.GenerationChunkOutputContextAdherence
> = generationChunkOutputContextAdherence;

export declare namespace GenerationChunkOutputContextAdherence {
  export type Raw = 'low' | 'medium' | 'high';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { generationChunkInputContextAdherence } from '../../api/types/GenerationChunkInputContextAdherence';

export const GenerationChunkInputContextAdherence: core.serialization.Schema<
  GenerationChunkInputContextAdherence.Raw,
  ElevenLabs.GenerationChunkInputContextAdherence
> = generationChunkInputContextAdherence;

export declare namespace GenerationChunkInputContextAdherence {
  export type Raw = 'low' | 'medium' | 'high';
}

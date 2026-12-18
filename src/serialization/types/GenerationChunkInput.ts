import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  generationChunkInputRequest,
  generationChunkInputResponse,
} from '../../api/types/GenerationChunkInput';
import type { AudioRefChunk } from './AudioRefChunk';
import type { ConditionStrength } from './ConditionStrength';
import type { GenerationChunkInputContextAdherence } from './GenerationChunkInputContextAdherence';

export const GenerationChunkInput: core.serialization.Schema<
  GenerationChunkInput.Raw,
  ElevenLabs.GenerationChunkInput
> = generationChunkInputResponse;

export declare namespace GenerationChunkInput {
  export interface Raw {
    text: string;
    duration_ms: number;
    positive_styles: string[];
    negative_styles?: string[] | null;
    context_adherence?: GenerationChunkInputContextAdherence.Raw | null;
    conditioning_ref?: AudioRefChunk.Raw | null;
    condition_strength?: ConditionStrength.Raw | null;
  }
}

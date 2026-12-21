import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  generationChunkOutputRequest,
  generationChunkOutputResponse,
} from '../../api/types/GenerationChunkOutput';
import type { AudioRefChunk } from './AudioRefChunk';
import type { ConditionStrength } from './ConditionStrength';
import type { GenerationChunkOutputContextAdherence } from './GenerationChunkOutputContextAdherence';

export const GenerationChunkOutput: core.serialization.Schema<
  GenerationChunkOutput.Raw,
  ElevenLabs.GenerationChunkOutput
> = generationChunkOutputResponse;

export declare namespace GenerationChunkOutput {
  export interface Raw {
    text: string;
    duration_ms: number;
    positive_styles: string[];
    negative_styles?: string[] | null;
    context_adherence?: GenerationChunkOutputContextAdherence.Raw | null;
    conditioning_ref?: AudioRefChunk.Raw | null;
    condition_strength?: ConditionStrength.Raw | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  compositionPlanChunksItemRequest,
  compositionPlanChunksItemResponse,
} from '../../api/types/CompositionPlanChunksItem';
import type { AudioRefChunk } from './AudioRefChunk';
import type { GenerationChunkInput } from './GenerationChunkInput';

export const CompositionPlanChunksItem: core.serialization.Schema<
  CompositionPlanChunksItem.Raw,
  ElevenLabs.CompositionPlanChunksItem
> = compositionPlanChunksItemResponse;

export declare namespace CompositionPlanChunksItem {
  export type Raw = GenerationChunkInput.Raw | AudioRefChunk.Raw;
}

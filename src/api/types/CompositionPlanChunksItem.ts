import * as core from '../../core';
import { GenerationChunkInput, generationChunkInput } from './GenerationChunkInput';
import { AudioRefChunk, audioRefChunk } from './AudioRefChunk';

export type CompositionPlanChunksItem = GenerationChunkInput | AudioRefChunk;

export const compositionPlanChunksItem: core.serialization.Schema<any, CompositionPlanChunksItem> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => generationChunkInput),
    core.serialization.lazy(() => audioRefChunk),
  ]);
export const compositionPlanChunksItemResponse = compositionPlanChunksItem;
export const compositionPlanChunksItemRequest = compositionPlanChunksItem;

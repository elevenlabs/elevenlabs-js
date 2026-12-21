import * as core from '../../core';
import { AudioChunkAlignment, audioChunkAlignment } from './AudioChunkAlignment';
import {
  AudioChunkNormalizedAlignment,
  audioChunkNormalizedAlignment,
} from './AudioChunkNormalizedAlignment';

export interface AudioChunk {
  audio?: string;
  alignment?: AudioChunkAlignment;
  normalizedAlignment?: AudioChunkNormalizedAlignment;
}
/**
 * zurg schema for the AudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioChunk: core.serialization.Schema<any, AudioChunk> = core.serialization.object({
  audio: core.serialization.string().optional(),
  alignment: core.serialization.lazy(() => audioChunkAlignment).optional(),
  normalizedAlignment: core.serialization.property(
    'normalized_alignment',
    core.serialization.lazy(() => audioChunkNormalizedAlignment).optional(),
  ),
});
export const audioChunkResponse = audioChunk;
export const audioChunkRequest = audioChunk;

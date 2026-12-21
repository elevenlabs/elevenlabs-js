import * as core from '../../core';
import { AudioChunkMultiAlignment, audioChunkMultiAlignment } from './AudioChunkMultiAlignment';
import {
  AudioChunkMultiNormalizedAlignment,
  audioChunkMultiNormalizedAlignment,
} from './AudioChunkMultiNormalizedAlignment';

export interface AudioChunkMulti {
  audio?: string;
  alignment?: AudioChunkMultiAlignment;
  normalizedAlignment?: AudioChunkMultiNormalizedAlignment;
  /** Identifies which context this response belongs to. Only set on the multi-context endpoint; omitted (None) on the single-context endpoint. */
  contextId?: string;
}
/**
 * zurg schema for the AudioChunkMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioChunkMulti: core.serialization.Schema<any, AudioChunkMulti> =
  core.serialization.object({
    audio: core.serialization.string().optional(),
    alignment: core.serialization.lazy(() => audioChunkMultiAlignment).optional(),
    normalizedAlignment: core.serialization.property(
      'normalized_alignment',
      core.serialization.lazy(() => audioChunkMultiNormalizedAlignment).optional(),
    ),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const audioChunkMultiResponse = audioChunkMulti;
export const audioChunkMultiRequest = audioChunkMulti;

import * as core from '../../core';
import {
  AudioOutputMultiNormalizedAlignment,
  audioOutputMultiNormalizedAlignment,
} from './AudioOutputMultiNormalizedAlignment';
import { AudioOutputMultiAlignment, audioOutputMultiAlignment } from './AudioOutputMultiAlignment';

export interface AudioOutputMulti {
  audio: string;
  isFinal?: boolean;
  normalizedAlignment?: AudioOutputMultiNormalizedAlignment;
  alignment?: AudioOutputMultiAlignment;
  contextId?: string;
}
/**
 * zurg schema for the AudioOutputMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioOutputMulti: core.serialization.Schema<any, AudioOutputMulti> =
  core.serialization.object({
    audio: core.serialization.string(),
    isFinal: core.serialization.property('is_final', core.serialization.boolean().optional()),
    normalizedAlignment: core.serialization.property(
      'normalized_alignment',
      core.serialization.lazy(() => audioOutputMultiNormalizedAlignment).optional(),
    ),
    alignment: core.serialization.lazy(() => audioOutputMultiAlignment).optional(),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const audioOutputMultiResponse = audioOutputMulti;
export const audioOutputMultiRequest = audioOutputMulti;

import * as core from '../../core';
import {
  AudioOutputNormalizedAlignment,
  audioOutputNormalizedAlignment,
} from './AudioOutputNormalizedAlignment';
import { AudioOutputAlignment, audioOutputAlignment } from './AudioOutputAlignment';

export interface AudioOutput {
  audio: string;
  isFinal?: boolean;
  normalizedAlignment?: AudioOutputNormalizedAlignment;
  alignment?: AudioOutputAlignment;
}
/**
 * zurg schema for the AudioOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioOutput: core.serialization.Schema<any, AudioOutput> = core.serialization.object({
  audio: core.serialization.string(),
  isFinal: core.serialization.property('is_final', core.serialization.boolean().optional()),
  normalizedAlignment: core.serialization.property(
    'normalized_alignment',
    core.serialization.lazy(() => audioOutputNormalizedAlignment).optional(),
  ),
  alignment: core.serialization.lazy(() => audioOutputAlignment).optional(),
});
export const audioOutputResponse = audioOutput;
export const audioOutputRequest = audioOutput;

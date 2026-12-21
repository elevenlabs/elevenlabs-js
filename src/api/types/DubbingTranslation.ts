import * as core from '../../core';
import {
  DubbingTranslationMessageType,
  dubbingTranslationMessageType,
} from './DubbingTranslationMessageType';

export interface DubbingTranslation {
  messageType: 'translation';
  text: string;
  segmentId: string;
  startS: number;
  endS: number;
  speakerId: string;
}
/**
 * zurg schema for the DubbingTranslation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranslation: core.serialization.Schema<any, DubbingTranslation> =
  core.serialization.object({
    text: core.serialization.string(),
    segmentId: core.serialization.property('segment_id', core.serialization.string()),
    startS: core.serialization.property('start_s', core.serialization.number()),
    endS: core.serialization.property('end_s', core.serialization.number()),
    speakerId: core.serialization.property('speaker_id', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, DubbingTranslation>;
export const dubbingTranslationResponse = dubbingTranslation;
export const dubbingTranslationRequest = dubbingTranslation;

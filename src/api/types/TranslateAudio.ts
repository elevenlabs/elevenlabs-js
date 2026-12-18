import * as core from '../../core';
import { TranslateAudioMessageType, translateAudioMessageType } from './TranslateAudioMessageType';

export interface TranslateAudio {
  messageType: 'audio';
  data: string;
  sampleRate: number;
}
/**
 * zurg schema for the TranslateAudio model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateAudio: core.serialization.Schema<any, TranslateAudio> =
  core.serialization.object({
    data: core.serialization.string(),
    sampleRate: core.serialization.property('sample_rate', core.serialization.number()),
  }) as unknown as core.serialization.Schema<any, TranslateAudio>;
export const translateAudioResponse = translateAudio;
export const translateAudioRequest = translateAudio;

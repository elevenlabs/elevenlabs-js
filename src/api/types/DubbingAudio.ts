import * as core from '../../core';
import { DubbingAudioMessageType, dubbingAudioMessageType } from './DubbingAudioMessageType';

export interface DubbingAudio {
  messageType: 'audio';
  data: string;
  sampleRate: number;
}
/**
 * zurg schema for the DubbingAudio model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingAudio: core.serialization.Schema<any, DubbingAudio> = core.serialization.object(
  {
    data: core.serialization.string(),
    sampleRate: core.serialization.property('sample_rate', core.serialization.number()),
  },
) as unknown as core.serialization.Schema<any, DubbingAudio>;
export const dubbingAudioResponse = dubbingAudio;
export const dubbingAudioRequest = dubbingAudio;

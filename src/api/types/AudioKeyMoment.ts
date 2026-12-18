import * as core from '../../core';

export interface AudioKeyMoment {
  timestampMs: number;
  type: string;
  description: string;
}
/**
 * zurg schema for the AudioKeyMoment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioKeyMoment: core.serialization.Schema<any, AudioKeyMoment> =
  core.serialization.object({
    timestampMs: core.serialization.property('timestamp_ms', core.serialization.number()),
    type: core.serialization.string(),
    description: core.serialization.string(),
  });
export const audioKeyMomentResponse = audioKeyMoment;
export const audioKeyMomentRequest = audioKeyMoment;

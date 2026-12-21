import * as core from '../../core';

export interface VideoKeyMoment {
  timestampMs: number;
  type: string;
  description: string;
}
/**
 * zurg schema for the VideoKeyMoment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoKeyMoment: core.serialization.Schema<any, VideoKeyMoment> =
  core.serialization.object({
    timestampMs: core.serialization.property('timestamp_ms', core.serialization.number()),
    type: core.serialization.string(),
    description: core.serialization.string(),
  });
export const videoKeyMomentResponse = videoKeyMoment;
export const videoKeyMomentRequest = videoKeyMoment;

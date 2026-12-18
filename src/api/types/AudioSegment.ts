import * as core from '../../core';

export interface AudioSegment {
  startMs: number;
  endMs: number;
  description: string;
  segmentType?: string;
  hasSpeech?: boolean;
  hasMusic?: boolean;
  pacing?: string;
}
/**
 * zurg schema for the AudioSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioSegment: core.serialization.Schema<any, AudioSegment> = core.serialization.object(
  {
    startMs: core.serialization.property('start_ms', core.serialization.number()),
    endMs: core.serialization.property('end_ms', core.serialization.number()),
    description: core.serialization.string(),
    segmentType: core.serialization.property(
      'segment_type',
      core.serialization.string().optional(),
    ),
    hasSpeech: core.serialization.property('has_speech', core.serialization.boolean().optional()),
    hasMusic: core.serialization.property('has_music', core.serialization.boolean().optional()),
    pacing: core.serialization.string().optional(),
  },
);
export const audioSegmentResponse = audioSegment;
export const audioSegmentRequest = audioSegment;

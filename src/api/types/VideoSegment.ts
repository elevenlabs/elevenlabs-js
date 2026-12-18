import * as core from '../../core';

export interface VideoSegment {
  startMs: number;
  endMs: number;
  description: string;
  subjects?: string[];
  shotType?: string;
  cameraMovement?: string;
  transitionIn?: string;
  hasSpeech?: boolean;
  hasMusic?: boolean;
  pacing?: string;
}
/**
 * zurg schema for the VideoSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoSegment: core.serialization.Schema<any, VideoSegment> = core.serialization.object(
  {
    startMs: core.serialization.property('start_ms', core.serialization.number()),
    endMs: core.serialization.property('end_ms', core.serialization.number()),
    description: core.serialization.string(),
    subjects: core.serialization.list(core.serialization.string()).optional(),
    shotType: core.serialization.property('shot_type', core.serialization.string().optional()),
    cameraMovement: core.serialization.property(
      'camera_movement',
      core.serialization.string().optional(),
    ),
    transitionIn: core.serialization.property(
      'transition_in',
      core.serialization.string().optional(),
    ),
    hasSpeech: core.serialization.property('has_speech', core.serialization.boolean().optional()),
    hasMusic: core.serialization.property('has_music', core.serialization.boolean().optional()),
    pacing: core.serialization.string().optional(),
  },
);
export const videoSegmentResponse = videoSegment;
export const videoSegmentRequest = videoSegment;

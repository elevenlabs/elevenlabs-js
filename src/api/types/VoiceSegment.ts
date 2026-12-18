import * as core from '../../core';

export interface VoiceSegment {
  /** The voice ID used for this segment */
  voiceId: string;
  /** Start time of this voice segment */
  startTimeSeconds: number;
  /** End time of this voice segment */
  endTimeSeconds: number;
  /** Start index in the characters array */
  characterStartIndex: number;
  /** End index in the characters array (exclusive) */
  characterEndIndex: number;
  /** Line of the dialogue (script) that this segment is a part of. */
  dialogueInputIndex: number;
}
/**
 * zurg schema for the VoiceSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSegment: core.serialization.Schema<any, VoiceSegment> = core.serialization.object(
  {
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    startTimeSeconds: core.serialization.property(
      'start_time_seconds',
      core.serialization.number(),
    ),
    endTimeSeconds: core.serialization.property('end_time_seconds', core.serialization.number()),
    characterStartIndex: core.serialization.property(
      'character_start_index',
      core.serialization.number(),
    ),
    characterEndIndex: core.serialization.property(
      'character_end_index',
      core.serialization.number(),
    ),
    dialogueInputIndex: core.serialization.property(
      'dialogue_input_index',
      core.serialization.number(),
    ),
  },
);
export const voiceSegmentResponse = voiceSegment;
export const voiceSegmentRequest = voiceSegment;

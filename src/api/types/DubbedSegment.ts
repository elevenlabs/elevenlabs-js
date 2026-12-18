import * as core from '../../core';
import { SegmentSubtitleFrame, segmentSubtitleFrame } from './SegmentSubtitleFrame';
import { DubbingMediaReference, dubbingMediaReference } from './DubbingMediaReference';

export interface DubbedSegment {
  startTime: number;
  endTime: number;
  text?: string;
  subtitles: SegmentSubtitleFrame[];
  audioStale: boolean;
  mediaRef?: DubbingMediaReference;
}
/**
 * zurg schema for the DubbedSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbedSegment: core.serialization.Schema<any, DubbedSegment> =
  core.serialization.object({
    startTime: core.serialization.property('start_time', core.serialization.number()),
    endTime: core.serialization.property('end_time', core.serialization.number()),
    text: core.serialization.string().optional(),
    subtitles: core.serialization.list(core.serialization.lazy(() => segmentSubtitleFrame)),
    audioStale: core.serialization.property('audio_stale', core.serialization.boolean()),
    mediaRef: core.serialization.property(
      'media_ref',
      core.serialization.lazy(() => dubbingMediaReference).optional(),
    ),
  });
export const dubbedSegmentResponse = dubbedSegment;
export const dubbedSegmentRequest = dubbedSegment;

import * as core from '../../core';
import { SegmentSubtitleFrame, segmentSubtitleFrame } from './SegmentSubtitleFrame';
import { DubbedSegment, dubbedSegment } from './DubbedSegment';

export interface SpeakerSegment {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
  subtitles: SegmentSubtitleFrame[];
  dubs: Record<string, DubbedSegment>;
}
/**
 * zurg schema for the SpeakerSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerSegment: core.serialization.Schema<any, SpeakerSegment> =
  core.serialization.object({
    id: core.serialization.string(),
    startTime: core.serialization.property('start_time', core.serialization.number()),
    endTime: core.serialization.property('end_time', core.serialization.number()),
    text: core.serialization.string(),
    subtitles: core.serialization.list(core.serialization.lazy(() => segmentSubtitleFrame)),
    dubs: core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => dubbedSegment),
    ),
  });
export const speakerSegmentResponse = speakerSegment;
export const speakerSegmentRequest = speakerSegment;

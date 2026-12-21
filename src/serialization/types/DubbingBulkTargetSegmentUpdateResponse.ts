import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingBulkTargetSegmentUpdateResponseRequest,
  dubbingBulkTargetSegmentUpdateResponseResponse,
} from '../../api/types/DubbingBulkTargetSegmentUpdateResponse';
import type { DubbingTargetTranscriptSegment } from './DubbingTargetTranscriptSegment';

export const DubbingBulkTargetSegmentUpdateResponse: core.serialization.Schema<
  DubbingBulkTargetSegmentUpdateResponse.Raw,
  ElevenLabs.DubbingBulkTargetSegmentUpdateResponse
> = dubbingBulkTargetSegmentUpdateResponseResponse;

export declare namespace DubbingBulkTargetSegmentUpdateResponse {
  export interface Raw {
    segments: DubbingTargetTranscriptSegment.Raw[];
    revision: number;
  }
}

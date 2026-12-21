import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingBulkSourceSegmentUpdateResponseRequest,
  dubbingBulkSourceSegmentUpdateResponseResponse,
} from '../../api/types/DubbingBulkSourceSegmentUpdateResponse';
import type { DubbingTranscriptSegment } from './DubbingTranscriptSegment';

export const DubbingBulkSourceSegmentUpdateResponse: core.serialization.Schema<
  DubbingBulkSourceSegmentUpdateResponse.Raw,
  ElevenLabs.DubbingBulkSourceSegmentUpdateResponse
> = dubbingBulkSourceSegmentUpdateResponseResponse;

export declare namespace DubbingBulkSourceSegmentUpdateResponse {
  export interface Raw {
    segments: DubbingTranscriptSegment.Raw[];
    revision: number;
  }
}

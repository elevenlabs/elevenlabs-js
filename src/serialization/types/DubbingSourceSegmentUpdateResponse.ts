import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingSourceSegmentUpdateResponseRequest,
  dubbingSourceSegmentUpdateResponseResponse,
} from '../../api/types/DubbingSourceSegmentUpdateResponse';
import type { DubbingTranscriptSegment } from './DubbingTranscriptSegment';

export const DubbingSourceSegmentUpdateResponse: core.serialization.Schema<
  DubbingSourceSegmentUpdateResponse.Raw,
  ElevenLabs.DubbingSourceSegmentUpdateResponse
> = dubbingSourceSegmentUpdateResponseResponse;

export declare namespace DubbingSourceSegmentUpdateResponse {
  export interface Raw {
    segment: DubbingTranscriptSegment.Raw;
    revision: number;
  }
}

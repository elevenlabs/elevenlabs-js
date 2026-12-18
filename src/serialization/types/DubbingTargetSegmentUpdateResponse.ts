import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTargetSegmentUpdateResponseRequest,
  dubbingTargetSegmentUpdateResponseResponse,
} from '../../api/types/DubbingTargetSegmentUpdateResponse';
import type { DubbingTargetTranscriptSegment } from './DubbingTargetTranscriptSegment';

export const DubbingTargetSegmentUpdateResponse: core.serialization.Schema<
  DubbingTargetSegmentUpdateResponse.Raw,
  ElevenLabs.DubbingTargetSegmentUpdateResponse
> = dubbingTargetSegmentUpdateResponseResponse;

export declare namespace DubbingTargetSegmentUpdateResponse {
  export interface Raw {
    segment: DubbingTargetTranscriptSegment.Raw;
    revision: number;
  }
}

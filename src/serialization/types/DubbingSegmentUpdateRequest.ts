import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingSegmentUpdateRequestRequest,
  dubbingSegmentUpdateRequestResponse,
} from '../../api/types/DubbingSegmentUpdateRequest';

export const DubbingSegmentUpdateRequest: core.serialization.Schema<
  DubbingSegmentUpdateRequest.Raw,
  ElevenLabs.DubbingSegmentUpdateRequest
> = dubbingSegmentUpdateRequestResponse;

export declare namespace DubbingSegmentUpdateRequest {
  export interface Raw {
    text?: string | null;
    speaker_id?: string | null;
    start_s?: number | null;
    end_s?: number | null;
  }
}

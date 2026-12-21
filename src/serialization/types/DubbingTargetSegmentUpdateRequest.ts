import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTargetSegmentUpdateRequestRequest,
  dubbingTargetSegmentUpdateRequestResponse,
} from '../../api/types/DubbingTargetSegmentUpdateRequest';

export const DubbingTargetSegmentUpdateRequest: core.serialization.Schema<
  DubbingTargetSegmentUpdateRequest.Raw,
  ElevenLabs.DubbingTargetSegmentUpdateRequest
> = dubbingTargetSegmentUpdateRequestResponse;

export declare namespace DubbingTargetSegmentUpdateRequest {
  export interface Raw {
    translation?: string | null;
  }
}

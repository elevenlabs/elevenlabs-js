import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  dubbingSegmentCreateRequestRequest,
  dubbingSegmentCreateRequestResponse,
} from '../../../../../../../../api/resources/dubbing/resources/project/resources/transcript/types/DubbingSegmentCreateRequest';

export const DubbingSegmentCreateRequest: core.serialization.Schema<
  DubbingSegmentCreateRequest.Raw,
  ElevenLabs.dubbing.project.transcript.DubbingSegmentCreateRequest
> = dubbingSegmentCreateRequestResponse;

export declare namespace DubbingSegmentCreateRequest {
  export interface Raw {
    text: string;
    speaker_id: string;
    start_s: number;
    end_s: number;
  }
}

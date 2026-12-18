import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  dubbingBulkSegmentUpdateRequestRequest,
  dubbingBulkSegmentUpdateRequestResponse,
} from '../../../../../../../../api/resources/dubbing/resources/project/resources/transcript/types/DubbingBulkSegmentUpdateRequest';
import type { DubbingSegmentUpdateRequest } from '../../../../../../../types/DubbingSegmentUpdateRequest';

export const DubbingBulkSegmentUpdateRequest: core.serialization.Schema<
  DubbingBulkSegmentUpdateRequest.Raw,
  ElevenLabs.dubbing.project.transcript.DubbingBulkSegmentUpdateRequest
> = dubbingBulkSegmentUpdateRequestResponse;

export declare namespace DubbingBulkSegmentUpdateRequest {
  export interface Raw {
    segments: Record<string, DubbingSegmentUpdateRequest.Raw>;
  }
}

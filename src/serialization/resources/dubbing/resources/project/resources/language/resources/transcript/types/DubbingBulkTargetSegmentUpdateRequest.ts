import type * as ElevenLabs from '../../../../../../../../../../api';
import * as core from '../../../../../../../../../../core';
import {
  dubbingBulkTargetSegmentUpdateRequestRequest,
  dubbingBulkTargetSegmentUpdateRequestResponse,
} from '../../../../../../../../../../api/resources/dubbing/resources/project/resources/language/resources/transcript/types/DubbingBulkTargetSegmentUpdateRequest';
import type { DubbingTargetSegmentUpdateRequest } from '../../../../../../../../../types/DubbingTargetSegmentUpdateRequest';

export const DubbingBulkTargetSegmentUpdateRequest: core.serialization.Schema<
  DubbingBulkTargetSegmentUpdateRequest.Raw,
  ElevenLabs.dubbing.project.language.transcript.DubbingBulkTargetSegmentUpdateRequest
> = dubbingBulkTargetSegmentUpdateRequestResponse;

export declare namespace DubbingBulkTargetSegmentUpdateRequest {
  export interface Raw {
    segments: Record<string, DubbingTargetSegmentUpdateRequest.Raw>;
  }
}

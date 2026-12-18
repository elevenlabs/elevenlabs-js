import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentDeleteResponseRequest,
  segmentDeleteResponseResponse,
} from '../../api/types/SegmentDeleteResponse';

export const SegmentDeleteResponse: core.serialization.Schema<
  SegmentDeleteResponse.Raw,
  ElevenLabs.SegmentDeleteResponse
> = segmentDeleteResponseResponse;

export declare namespace SegmentDeleteResponse {
  export interface Raw {
    version: number;
  }
}

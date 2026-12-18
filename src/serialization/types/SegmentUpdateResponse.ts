import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentUpdateResponseRequest,
  segmentUpdateResponseResponse,
} from '../../api/types/SegmentUpdateResponse';

export const SegmentUpdateResponse: core.serialization.Schema<
  SegmentUpdateResponse.Raw,
  ElevenLabs.SegmentUpdateResponse
> = segmentUpdateResponseResponse;

export declare namespace SegmentUpdateResponse {
  export interface Raw {
    version: number;
  }
}

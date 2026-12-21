import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentCreateResponseRequest,
  segmentCreateResponseResponse,
} from '../../api/types/SegmentCreateResponse';

export const SegmentCreateResponse: core.serialization.Schema<
  SegmentCreateResponse.Raw,
  ElevenLabs.SegmentCreateResponse
> = segmentCreateResponseResponse;

export declare namespace SegmentCreateResponse {
  export interface Raw {
    version: number;
    new_segment: string;
  }
}

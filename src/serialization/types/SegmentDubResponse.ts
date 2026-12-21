import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentDubResponseRequest,
  segmentDubResponseResponse,
} from '../../api/types/SegmentDubResponse';

export const SegmentDubResponse: core.serialization.Schema<
  SegmentDubResponse.Raw,
  ElevenLabs.SegmentDubResponse
> = segmentDubResponseResponse;

export declare namespace SegmentDubResponse {
  export interface Raw {
    version: number;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentUpdatePayloadRequest,
  segmentUpdatePayloadResponse,
} from '../../api/types/SegmentUpdatePayload';

export const SegmentUpdatePayload: core.serialization.Schema<
  SegmentUpdatePayload.Raw,
  ElevenLabs.SegmentUpdatePayload
> = segmentUpdatePayloadResponse;

export declare namespace SegmentUpdatePayload {
  export interface Raw {
    start_time?: number | null;
    end_time?: number | null;
    text?: string | null;
  }
}

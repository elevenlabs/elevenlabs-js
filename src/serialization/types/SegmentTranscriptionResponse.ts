import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentTranscriptionResponseRequest,
  segmentTranscriptionResponseResponse,
} from '../../api/types/SegmentTranscriptionResponse';

export const SegmentTranscriptionResponse: core.serialization.Schema<
  SegmentTranscriptionResponse.Raw,
  ElevenLabs.SegmentTranscriptionResponse
> = segmentTranscriptionResponseResponse;

export declare namespace SegmentTranscriptionResponse {
  export interface Raw {
    version: number;
  }
}

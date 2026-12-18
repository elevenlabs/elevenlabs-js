import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentTranslationResponseRequest,
  segmentTranslationResponseResponse,
} from '../../api/types/SegmentTranslationResponse';

export const SegmentTranslationResponse: core.serialization.Schema<
  SegmentTranslationResponse.Raw,
  ElevenLabs.SegmentTranslationResponse
> = segmentTranslationResponseResponse;

export declare namespace SegmentTranslationResponse {
  export interface Raw {
    version: number;
  }
}

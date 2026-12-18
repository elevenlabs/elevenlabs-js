import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTargetTranscriptResponseRequest,
  dubbingTargetTranscriptResponseResponse,
} from '../../api/types/DubbingTargetTranscriptResponse';
import type { DubbingTargetTranscriptSegment } from './DubbingTargetTranscriptSegment';

export const DubbingTargetTranscriptResponse: core.serialization.Schema<
  DubbingTargetTranscriptResponse.Raw,
  ElevenLabs.DubbingTargetTranscriptResponse
> = dubbingTargetTranscriptResponseResponse;

export declare namespace DubbingTargetTranscriptResponse {
  export interface Raw {
    source_language?: string | null;
    target_language: string;
    segments: DubbingTargetTranscriptSegment.Raw[];
    revision: number;
  }
}

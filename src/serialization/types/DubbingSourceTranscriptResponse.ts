import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingSourceTranscriptResponseRequest,
  dubbingSourceTranscriptResponseResponse,
} from '../../api/types/DubbingSourceTranscriptResponse';
import type { DubbingTranscriptSegment } from './DubbingTranscriptSegment';

export const DubbingSourceTranscriptResponse: core.serialization.Schema<
  DubbingSourceTranscriptResponse.Raw,
  ElevenLabs.DubbingSourceTranscriptResponse
> = dubbingSourceTranscriptResponseResponse;

export declare namespace DubbingSourceTranscriptResponse {
  export interface Raw {
    language?: string | null;
    segments: DubbingTranscriptSegment.Raw[];
    revision: number;
  }
}

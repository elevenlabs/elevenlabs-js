import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptSegmentRequest,
  dubbingTranscriptSegmentResponse,
} from '../../api/types/DubbingTranscriptSegment';

export const DubbingTranscriptSegment: core.serialization.Schema<
  DubbingTranscriptSegment.Raw,
  ElevenLabs.DubbingTranscriptSegment
> = dubbingTranscriptSegmentResponse;

export declare namespace DubbingTranscriptSegment {
  export interface Raw {
    id: string;
    text: string;
    speaker_id: string;
    start_s: number;
    end_s: number;
    external_id?: string | null;
  }
}

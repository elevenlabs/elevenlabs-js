import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTargetTranscriptSegmentRequest,
  dubbingTargetTranscriptSegmentResponse,
} from '../../api/types/DubbingTargetTranscriptSegment';

export const DubbingTargetTranscriptSegment: core.serialization.Schema<
  DubbingTargetTranscriptSegment.Raw,
  ElevenLabs.DubbingTargetTranscriptSegment
> = dubbingTargetTranscriptSegmentResponse;

export declare namespace DubbingTargetTranscriptSegment {
  export interface Raw {
    id: string;
    speaker_id: string;
    start_s: number;
    end_s: number;
    source_text: string;
    translation?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingCommittedTranscriptRequest,
  dubbingCommittedTranscriptResponse,
} from '../../api/types/DubbingCommittedTranscript';
import type { DubbingCommittedTranscriptMessageType } from './DubbingCommittedTranscriptMessageType';

export const DubbingCommittedTranscript: core.serialization.Schema<
  DubbingCommittedTranscript.Raw,
  ElevenLabs.DubbingCommittedTranscript
> = dubbingCommittedTranscriptResponse as unknown as core.serialization.Schema<
  DubbingCommittedTranscript.Raw,
  ElevenLabs.DubbingCommittedTranscript
>;

export declare namespace DubbingCommittedTranscript {
  export interface Raw {
    message_type: DubbingCommittedTranscriptMessageType.Raw;
    text: string;
    segment_id: string;
    start_s: number;
    end_s: number;
    speaker_id: string;
  }
}

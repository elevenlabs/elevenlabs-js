import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptRequest,
  committedTranscriptResponse,
} from '../../api/types/CommittedTranscript';
import type { CommittedTranscriptMessageType } from './CommittedTranscriptMessageType';

export const CommittedTranscript: core.serialization.Schema<
  CommittedTranscript.Raw,
  ElevenLabs.CommittedTranscript
> = committedTranscriptResponse;

export declare namespace CommittedTranscript {
  export interface Raw {
    message_type?: CommittedTranscriptMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    segment_index?: number | null;
  }
}

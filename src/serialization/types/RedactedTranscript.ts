import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  redactedTranscriptRequest,
  redactedTranscriptResponse,
} from '../../api/types/RedactedTranscript';
import type { RedactedTranscriptMessageType } from './RedactedTranscriptMessageType';

export const RedactedTranscript: core.serialization.Schema<
  RedactedTranscript.Raw,
  ElevenLabs.RedactedTranscript
> = redactedTranscriptResponse;

export declare namespace RedactedTranscript {
  export interface Raw {
    message_type?: RedactedTranscriptMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    redacted_text: string;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { redactedTranscriptMessageType } from '../../api/types/RedactedTranscriptMessageType';

export const RedactedTranscriptMessageType: core.serialization.Schema<
  RedactedTranscriptMessageType.Raw,
  ElevenLabs.RedactedTranscriptMessageType
> = redactedTranscriptMessageType;

export declare namespace RedactedTranscriptMessageType {
  export type Raw = 'redacted_transcript';
}

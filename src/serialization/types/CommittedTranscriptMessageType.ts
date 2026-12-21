import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptMessageType } from '../../api/types/CommittedTranscriptMessageType';

export const CommittedTranscriptMessageType: core.serialization.Schema<
  CommittedTranscriptMessageType.Raw,
  ElevenLabs.CommittedTranscriptMessageType
> = committedTranscriptMessageType;

export declare namespace CommittedTranscriptMessageType {
  export type Raw = 'committed_transcript';
}

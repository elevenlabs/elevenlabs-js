import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingCommittedTranscriptMessageType } from '../../api/types/DubbingCommittedTranscriptMessageType';

export const DubbingCommittedTranscriptMessageType: core.serialization.Schema<
  DubbingCommittedTranscriptMessageType.Raw,
  ElevenLabs.DubbingCommittedTranscriptMessageType
> = dubbingCommittedTranscriptMessageType;

export declare namespace DubbingCommittedTranscriptMessageType {
  export type Raw = 'committed_transcript';
}

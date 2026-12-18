import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingPartialTranscriptMessageType } from '../../api/types/DubbingPartialTranscriptMessageType';

export const DubbingPartialTranscriptMessageType: core.serialization.Schema<
  DubbingPartialTranscriptMessageType.Raw,
  ElevenLabs.DubbingPartialTranscriptMessageType
> = dubbingPartialTranscriptMessageType;

export declare namespace DubbingPartialTranscriptMessageType {
  export type Raw = 'partial_transcript';
}

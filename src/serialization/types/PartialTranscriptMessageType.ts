import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { partialTranscriptMessageType } from '../../api/types/PartialTranscriptMessageType';

export const PartialTranscriptMessageType: core.serialization.Schema<
  PartialTranscriptMessageType.Raw,
  ElevenLabs.PartialTranscriptMessageType
> = partialTranscriptMessageType;

export declare namespace PartialTranscriptMessageType {
  export type Raw = 'partial_transcript';
}

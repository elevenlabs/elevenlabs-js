import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { diarizedTranscriptMessageType } from '../../api/types/DiarizedTranscriptMessageType';

export const DiarizedTranscriptMessageType: core.serialization.Schema<
  DiarizedTranscriptMessageType.Raw,
  ElevenLabs.DiarizedTranscriptMessageType
> = diarizedTranscriptMessageType;

export declare namespace DiarizedTranscriptMessageType {
  export type Raw = 'diarized_transcript';
}

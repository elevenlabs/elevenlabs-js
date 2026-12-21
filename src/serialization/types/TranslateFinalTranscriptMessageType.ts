import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateFinalTranscriptMessageType } from '../../api/types/TranslateFinalTranscriptMessageType';

export const TranslateFinalTranscriptMessageType: core.serialization.Schema<
  TranslateFinalTranscriptMessageType.Raw,
  ElevenLabs.TranslateFinalTranscriptMessageType
> = translateFinalTranscriptMessageType;

export declare namespace TranslateFinalTranscriptMessageType {
  export type Raw = 'final_transcript';
}

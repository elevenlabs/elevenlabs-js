import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translatePartialTranscriptMessageType } from '../../api/types/TranslatePartialTranscriptMessageType';

export const TranslatePartialTranscriptMessageType: core.serialization.Schema<
  TranslatePartialTranscriptMessageType.Raw,
  ElevenLabs.TranslatePartialTranscriptMessageType
> = translatePartialTranscriptMessageType;

export declare namespace TranslatePartialTranscriptMessageType {
  export type Raw = 'partial_transcript';
}

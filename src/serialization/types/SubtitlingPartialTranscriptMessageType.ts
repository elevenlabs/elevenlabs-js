import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingPartialTranscriptMessageType } from '../../api/types/SubtitlingPartialTranscriptMessageType';

export const SubtitlingPartialTranscriptMessageType: core.serialization.Schema<
  SubtitlingPartialTranscriptMessageType.Raw,
  ElevenLabs.SubtitlingPartialTranscriptMessageType
> = subtitlingPartialTranscriptMessageType;

export declare namespace SubtitlingPartialTranscriptMessageType {
  export type Raw = 'partial_transcript';
}

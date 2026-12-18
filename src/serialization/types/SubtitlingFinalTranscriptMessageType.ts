import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingFinalTranscriptMessageType } from '../../api/types/SubtitlingFinalTranscriptMessageType';

export const SubtitlingFinalTranscriptMessageType: core.serialization.Schema<
  SubtitlingFinalTranscriptMessageType.Raw,
  ElevenLabs.SubtitlingFinalTranscriptMessageType
> = subtitlingFinalTranscriptMessageType;

export declare namespace SubtitlingFinalTranscriptMessageType {
  export type Raw = 'final_transcript';
}

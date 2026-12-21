import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  diarizedTranscriptRequest,
  diarizedTranscriptResponse,
} from '../../api/types/DiarizedTranscript';
import type { DiarizedTranscriptMessageType } from './DiarizedTranscriptMessageType';
import type { DiarizedTranscriptWordsItem } from './DiarizedTranscriptWordsItem';

export const DiarizedTranscript: core.serialization.Schema<
  DiarizedTranscript.Raw,
  ElevenLabs.DiarizedTranscript
> = diarizedTranscriptResponse;

export declare namespace DiarizedTranscript {
  export interface Raw {
    message_type?: DiarizedTranscriptMessageType.Raw | null;
    channel_index?: number | null;
    segment_index: number;
    text: string;
    words: DiarizedTranscriptWordsItem.Raw[];
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  partialTranscriptRequest,
  partialTranscriptResponse,
} from '../../api/types/PartialTranscript';
import type { PartialTranscriptMessageType } from './PartialTranscriptMessageType';
import type { PartialTranscriptWordsItem } from './PartialTranscriptWordsItem';

export const PartialTranscript: core.serialization.Schema<
  PartialTranscript.Raw,
  ElevenLabs.PartialTranscript
> = partialTranscriptResponse;

export declare namespace PartialTranscript {
  export interface Raw {
    message_type?: PartialTranscriptMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    turn_probability?: number | null;
    language_code?: string | null;
    words?: PartialTranscriptWordsItem.Raw[] | null;
  }
}

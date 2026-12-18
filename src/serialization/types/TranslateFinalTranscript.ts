import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateFinalTranscriptRequest,
  translateFinalTranscriptResponse,
} from '../../api/types/TranslateFinalTranscript';
import type { TranslateFinalTranscriptMessageType } from './TranslateFinalTranscriptMessageType';

export const TranslateFinalTranscript: core.serialization.Schema<
  TranslateFinalTranscript.Raw,
  ElevenLabs.TranslateFinalTranscript
> = translateFinalTranscriptResponse as unknown as core.serialization.Schema<
  TranslateFinalTranscript.Raw,
  ElevenLabs.TranslateFinalTranscript
>;

export declare namespace TranslateFinalTranscript {
  export interface Raw {
    message_type: TranslateFinalTranscriptMessageType.Raw;
    text: string;
    language_code?: string | null;
  }
}

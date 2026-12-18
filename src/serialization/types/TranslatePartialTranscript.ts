import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translatePartialTranscriptRequest,
  translatePartialTranscriptResponse,
} from '../../api/types/TranslatePartialTranscript';
import type { TranslatePartialTranscriptMessageType } from './TranslatePartialTranscriptMessageType';

export const TranslatePartialTranscript: core.serialization.Schema<
  TranslatePartialTranscript.Raw,
  ElevenLabs.TranslatePartialTranscript
> = translatePartialTranscriptResponse as unknown as core.serialization.Schema<
  TranslatePartialTranscript.Raw,
  ElevenLabs.TranslatePartialTranscript
>;

export declare namespace TranslatePartialTranscript {
  export interface Raw {
    message_type: TranslatePartialTranscriptMessageType.Raw;
    text: string;
    language_code?: string | null;
  }
}

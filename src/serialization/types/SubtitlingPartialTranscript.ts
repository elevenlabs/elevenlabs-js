import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingPartialTranscriptRequest,
  subtitlingPartialTranscriptResponse,
} from '../../api/types/SubtitlingPartialTranscript';
import type { SubtitlingPartialTranscriptMessageType } from './SubtitlingPartialTranscriptMessageType';

export const SubtitlingPartialTranscript: core.serialization.Schema<
  SubtitlingPartialTranscript.Raw,
  ElevenLabs.SubtitlingPartialTranscript
> = subtitlingPartialTranscriptResponse as unknown as core.serialization.Schema<
  SubtitlingPartialTranscript.Raw,
  ElevenLabs.SubtitlingPartialTranscript
>;

export declare namespace SubtitlingPartialTranscript {
  export interface Raw {
    message_type: SubtitlingPartialTranscriptMessageType.Raw;
    text: string;
    language_code?: string | null;
  }
}

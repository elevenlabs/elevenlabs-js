import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingFinalTranscriptRequest,
  subtitlingFinalTranscriptResponse,
} from '../../api/types/SubtitlingFinalTranscript';
import type { SubtitlingFinalTranscriptMessageType } from './SubtitlingFinalTranscriptMessageType';

export const SubtitlingFinalTranscript: core.serialization.Schema<
  SubtitlingFinalTranscript.Raw,
  ElevenLabs.SubtitlingFinalTranscript
> = subtitlingFinalTranscriptResponse as unknown as core.serialization.Schema<
  SubtitlingFinalTranscript.Raw,
  ElevenLabs.SubtitlingFinalTranscript
>;

export declare namespace SubtitlingFinalTranscript {
  export interface Raw {
    message_type: SubtitlingFinalTranscriptMessageType.Raw;
    text: string;
    language_code?: string | null;
  }
}

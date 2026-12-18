import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingTranscriptsResponseModelTranscriptFormat } from '../../api/types/DubbingTranscriptsResponseModelTranscriptFormat';

export const DubbingTranscriptsResponseModelTranscriptFormat: core.serialization.Schema<
  DubbingTranscriptsResponseModelTranscriptFormat.Raw,
  ElevenLabs.DubbingTranscriptsResponseModelTranscriptFormat
> = dubbingTranscriptsResponseModelTranscriptFormat;

export declare namespace DubbingTranscriptsResponseModelTranscriptFormat {
  export type Raw = 'srt' | 'webvtt' | 'json';
}

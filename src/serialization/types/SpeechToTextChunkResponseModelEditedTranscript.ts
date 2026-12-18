import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechToTextChunkResponseModelEditedTranscriptRequest,
  speechToTextChunkResponseModelEditedTranscriptResponse,
} from '../../api/types/SpeechToTextChunkResponseModelEditedTranscript';
import type { EditedTranscriptResponse as _EditedTranscriptResponse } from './EditedTranscriptResponse';
import type { TranscriptEditError as _TranscriptEditError } from './TranscriptEditError';

export const SpeechToTextChunkResponseModelEditedTranscript: core.serialization.Schema<
  SpeechToTextChunkResponseModelEditedTranscript.Raw,
  ElevenLabs.SpeechToTextChunkResponseModelEditedTranscript
> = speechToTextChunkResponseModelEditedTranscriptResponse;

export declare namespace SpeechToTextChunkResponseModelEditedTranscript {
  export type Raw =
    | SpeechToTextChunkResponseModelEditedTranscript.Transcript
    | SpeechToTextChunkResponseModelEditedTranscript.Error;

  export interface Transcript extends _EditedTranscriptResponse.Raw {
    kind: 'transcript';
  }
  export interface Error extends _TranscriptEditError.Raw {
    kind: 'error';
  }
}

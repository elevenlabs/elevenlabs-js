import * as core from '../../core';
import {
  EditedTranscriptResponse as _EditedTranscriptResponse,
  editedTranscriptResponse,
} from './EditedTranscriptResponse';
import {
  TranscriptEditError as _TranscriptEditError,
  transcriptEditError,
} from './TranscriptEditError';

export type SpeechToTextChunkResponseModelEditedTranscript =
  | SpeechToTextChunkResponseModelEditedTranscript.Transcript
  | SpeechToTextChunkResponseModelEditedTranscript.Error;

export namespace SpeechToTextChunkResponseModelEditedTranscript {
  export interface Transcript extends _EditedTranscriptResponse {
    kind: 'transcript';
  }
  export interface Error extends _TranscriptEditError {
    kind: 'error';
  }
  export type Request =
    | SpeechToTextChunkResponseModelEditedTranscript.Transcript
    | SpeechToTextChunkResponseModelEditedTranscript.Error;
}

export const speechToTextChunkResponseModelEditedTranscript: core.serialization.Schema<
  any,
  SpeechToTextChunkResponseModelEditedTranscript
> = core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
  transcript: core.serialization.lazyObject(
    () => editedTranscriptResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  error: core.serialization.lazyObject(
    () => transcriptEditError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const speechToTextChunkResponseModelEditedTranscriptResponse =
  speechToTextChunkResponseModelEditedTranscript;
export const speechToTextChunkResponseModelEditedTranscriptRequest =
  speechToTextChunkResponseModelEditedTranscript;

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptRevisionResponseRequest,
  dubbingTranscriptRevisionResponseResponse,
} from '../../api/types/DubbingTranscriptRevisionResponse';

export const DubbingTranscriptRevisionResponse: core.serialization.Schema<
  DubbingTranscriptRevisionResponse.Raw,
  ElevenLabs.DubbingTranscriptRevisionResponse
> = dubbingTranscriptRevisionResponseResponse;

export declare namespace DubbingTranscriptRevisionResponse {
  export interface Raw {
    revision: number;
  }
}

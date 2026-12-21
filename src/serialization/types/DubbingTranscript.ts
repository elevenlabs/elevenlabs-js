import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptRequest,
  dubbingTranscriptResponse,
} from '../../api/types/DubbingTranscript';
import type { DubbingTranscriptUtterance } from './DubbingTranscriptUtterance';

export const DubbingTranscript: core.serialization.Schema<
  DubbingTranscript.Raw,
  ElevenLabs.DubbingTranscript
> = dubbingTranscriptResponse;

export declare namespace DubbingTranscript {
  export interface Raw {
    language: string;
    utterances: DubbingTranscriptUtterance.Raw[];
  }
}

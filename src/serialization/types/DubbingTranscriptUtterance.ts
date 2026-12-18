import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptUtteranceRequest,
  dubbingTranscriptUtteranceResponse,
} from '../../api/types/DubbingTranscriptUtterance';
import type { DubbingTranscriptWord } from './DubbingTranscriptWord';

export const DubbingTranscriptUtterance: core.serialization.Schema<
  DubbingTranscriptUtterance.Raw,
  ElevenLabs.DubbingTranscriptUtterance
> = dubbingTranscriptUtteranceResponse;

export declare namespace DubbingTranscriptUtterance {
  export interface Raw {
    text?: string | null;
    speaker_id?: string | null;
    start_s?: number | null;
    end_s?: number | null;
    words?: DubbingTranscriptWord.Raw[] | null;
  }
}

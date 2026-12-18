import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptWordRequest,
  dubbingTranscriptWordResponse,
} from '../../api/types/DubbingTranscriptWord';
import type { DubbingTranscriptCharacter } from './DubbingTranscriptCharacter';

export const DubbingTranscriptWord: core.serialization.Schema<
  DubbingTranscriptWord.Raw,
  ElevenLabs.DubbingTranscriptWord
> = dubbingTranscriptWordResponse;

export declare namespace DubbingTranscriptWord {
  export interface Raw {
    text?: string | null;
    word_type?: string | null;
    start_s?: number | null;
    end_s?: number | null;
    characters?: DubbingTranscriptCharacter.Raw[] | null;
  }
}

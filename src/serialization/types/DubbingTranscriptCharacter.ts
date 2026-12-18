import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptCharacterRequest,
  dubbingTranscriptCharacterResponse,
} from '../../api/types/DubbingTranscriptCharacter';

export const DubbingTranscriptCharacter: core.serialization.Schema<
  DubbingTranscriptCharacter.Raw,
  ElevenLabs.DubbingTranscriptCharacter
> = dubbingTranscriptCharacterResponse;

export declare namespace DubbingTranscriptCharacter {
  export interface Raw {
    text?: string | null;
    start_s?: number | null;
    end_s?: number | null;
  }
}

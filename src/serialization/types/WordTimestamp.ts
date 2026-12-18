import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { wordTimestampRequest, wordTimestampResponse } from '../../api/types/WordTimestamp';

export const WordTimestamp: core.serialization.Schema<WordTimestamp.Raw, ElevenLabs.WordTimestamp> =
  wordTimestampResponse;

export declare namespace WordTimestamp {
  export interface Raw {
    word: string;
    start_ms: number;
    end_ms: number;
  }
}

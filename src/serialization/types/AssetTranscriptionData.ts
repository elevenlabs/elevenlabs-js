import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  assetTranscriptionDataRequest,
  assetTranscriptionDataResponse,
} from '../../api/types/AssetTranscriptionData';

export const AssetTranscriptionData: core.serialization.Schema<
  AssetTranscriptionData.Raw,
  ElevenLabs.AssetTranscriptionData
> = assetTranscriptionDataResponse;

export declare namespace AssetTranscriptionData {
  export interface Raw {
    language_code: string;
    text: string;
    words: string[];
    word_start_times_ms: number[];
    word_end_times_ms: number[];
    word_speaker_ids: string[];
  }
}

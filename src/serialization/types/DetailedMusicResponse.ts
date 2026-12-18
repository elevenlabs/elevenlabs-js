import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  detailedMusicResponseRequest,
  detailedMusicResponseResponse,
} from '../../api/types/DetailedMusicResponse';
import type { DetailedMusicResponseCompositionPlan } from './DetailedMusicResponseCompositionPlan';
import type { SongMetadata } from './SongMetadata';
import type { WordTimestamp } from './WordTimestamp';

export const DetailedMusicResponse: core.serialization.Schema<
  DetailedMusicResponse.Raw,
  ElevenLabs.DetailedMusicResponse
> = detailedMusicResponseResponse;

export declare namespace DetailedMusicResponse {
  export interface Raw {
    composition_plan: DetailedMusicResponseCompositionPlan.Raw;
    song_metadata: SongMetadata.Raw;
    words_timestamps: WordTimestamp.Raw[] | null;
    waveform_visual?: number[] | null;
  }
}

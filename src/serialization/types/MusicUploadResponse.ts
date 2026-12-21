import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicUploadResponseRequest,
  musicUploadResponseResponse,
} from '../../api/types/MusicUploadResponse';
import type { MusicUploadResponseCompositionPlan } from './MusicUploadResponseCompositionPlan';
import type { WordTimestamp } from './WordTimestamp';

export const MusicUploadResponse: core.serialization.Schema<
  MusicUploadResponse.Raw,
  ElevenLabs.MusicUploadResponse
> = musicUploadResponseResponse;

export declare namespace MusicUploadResponse {
  export interface Raw {
    song_id: string;
    composition_plan?: MusicUploadResponseCompositionPlan.Raw | null;
    words_timestamps?: WordTimestamp.Raw[] | null;
    waveform_visual?: number[] | null;
  }
}

import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  composeDetailedMusicResponseRequest,
  composeDetailedMusicResponseResponse,
} from '../../../../api/resources/music/types/ComposeDetailedMusicResponse';

export const ComposeDetailedMusicResponse: core.serialization.Schema<
  ComposeDetailedMusicResponse.Raw,
  ElevenLabs.music.ComposeDetailedMusicResponse
> = composeDetailedMusicResponseResponse;

export declare namespace ComposeDetailedMusicResponse {
  export interface Raw {
    composition_plan?: Record<string, unknown> | null;
    song_metadata?: Record<string, unknown> | null;
    audio?: string | null;
  }
}

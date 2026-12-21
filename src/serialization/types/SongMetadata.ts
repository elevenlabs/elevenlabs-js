import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { songMetadataRequest, songMetadataResponse } from '../../api/types/SongMetadata';

export const SongMetadata: core.serialization.Schema<SongMetadata.Raw, ElevenLabs.SongMetadata> =
  songMetadataResponse;

export declare namespace SongMetadata {
  export interface Raw {
    title: string | null;
    description: string | null;
    genres: string[];
    languages: string[];
    is_explicit: boolean | null;
  }
}

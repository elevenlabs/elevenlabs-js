import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicExploreSongSourceContextRequest,
  musicExploreSongSourceContextResponse,
} from '../../api/types/MusicExploreSongSourceContext';

export const MusicExploreSongSourceContext: core.serialization.Schema<
  MusicExploreSongSourceContext.Raw,
  ElevenLabs.MusicExploreSongSourceContext
> = musicExploreSongSourceContextResponse;

export declare namespace MusicExploreSongSourceContext {
  export interface Raw {
    music_explore_song_id: string;
    title?: string | null;
    description?: string | null;
    bpm?: number | null;
    vocals?: string | null;
    lyrics?: string | null;
  }
}

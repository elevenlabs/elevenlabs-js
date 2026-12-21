import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  songSourceContextRequest,
  songSourceContextResponse,
} from '../../api/types/SongSourceContext';

export const SongSourceContext: core.serialization.Schema<
  SongSourceContext.Raw,
  ElevenLabs.SongSourceContext
> = songSourceContextResponse;

export declare namespace SongSourceContext {
  export interface Raw {
    song_id: string;
    chat_id?: string | null;
    title?: string | null;
    description?: string | null;
    genres?: string[] | null;
    languages?: string[] | null;
    is_explicit?: boolean | null;
    bpm?: number | null;
    generation_settings?: Record<string, unknown> | null;
  }
}

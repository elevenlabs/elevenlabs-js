import * as core from '../../core';

export interface MusicExploreSongSourceContext {
  musicExploreSongId: string;
  title?: string;
  description?: string;
  bpm?: number;
  vocals?: string;
  lyrics?: string;
}
/**
 * zurg schema for the MusicExploreSongSourceContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const musicExploreSongSourceContext: core.serialization.Schema<
  any,
  MusicExploreSongSourceContext
> = core.serialization.object({
  musicExploreSongId: core.serialization.property(
    'music_explore_song_id',
    core.serialization.string(),
  ),
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  bpm: core.serialization.number().optional(),
  vocals: core.serialization.string().optional(),
  lyrics: core.serialization.string().optional(),
});
export const musicExploreSongSourceContextResponse = musicExploreSongSourceContext;
export const musicExploreSongSourceContextRequest = musicExploreSongSourceContext;

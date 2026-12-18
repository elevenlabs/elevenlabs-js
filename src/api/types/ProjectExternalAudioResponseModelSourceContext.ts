import * as core from '../../core';
import { SongSourceContext as _SongSourceContext, songSourceContext } from './SongSourceContext';
import {
  MusicExploreSongSourceContext as _MusicExploreSongSourceContext,
  musicExploreSongSourceContext,
} from './MusicExploreSongSourceContext';
import { SfxSourceContext as _SfxSourceContext, sfxSourceContext } from './SfxSourceContext';

export type ProjectExternalAudioResponseModelSourceContext =
  | ProjectExternalAudioResponseModelSourceContext.Song
  | ProjectExternalAudioResponseModelSourceContext.MusicExploreSong
  | ProjectExternalAudioResponseModelSourceContext.Sfx;

export namespace ProjectExternalAudioResponseModelSourceContext {
  export interface Song extends _SongSourceContext {
    sourceType: 'song';
  }
  export interface MusicExploreSong extends _MusicExploreSongSourceContext {
    sourceType: 'music_explore_song';
  }
  export interface Sfx extends _SfxSourceContext {
    sourceType: 'sfx';
  }
}

export const projectExternalAudioResponseModelSourceContext: core.serialization.Schema<
  any,
  ProjectExternalAudioResponseModelSourceContext
> = core.serialization.union(core.serialization.discriminant('sourceType', 'source_type'), {
  song: core.serialization.lazyObject(
    () => songSourceContext as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  music_explore_song: core.serialization.lazyObject(
    () => musicExploreSongSourceContext as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sfx: core.serialization.lazyObject(
    () => sfxSourceContext as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const projectExternalAudioResponseModelSourceContextResponse =
  projectExternalAudioResponseModelSourceContext;
export const projectExternalAudioResponseModelSourceContextRequest =
  projectExternalAudioResponseModelSourceContext;

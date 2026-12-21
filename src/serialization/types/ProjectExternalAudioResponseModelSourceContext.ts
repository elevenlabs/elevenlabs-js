import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectExternalAudioResponseModelSourceContextRequest,
  projectExternalAudioResponseModelSourceContextResponse,
} from '../../api/types/ProjectExternalAudioResponseModelSourceContext';
import type { MusicExploreSongSourceContext as _MusicExploreSongSourceContext } from './MusicExploreSongSourceContext';
import type { SfxSourceContext as _SfxSourceContext } from './SfxSourceContext';
import type { SongSourceContext as _SongSourceContext } from './SongSourceContext';

export const ProjectExternalAudioResponseModelSourceContext: core.serialization.Schema<
  ProjectExternalAudioResponseModelSourceContext.Raw,
  ElevenLabs.ProjectExternalAudioResponseModelSourceContext
> = projectExternalAudioResponseModelSourceContextResponse;

export declare namespace ProjectExternalAudioResponseModelSourceContext {
  export type Raw =
    | ProjectExternalAudioResponseModelSourceContext.Song
    | ProjectExternalAudioResponseModelSourceContext.MusicExploreSong
    | ProjectExternalAudioResponseModelSourceContext.Sfx;

  export interface Song extends _SongSourceContext.Raw {
    source_type: 'song';
  }
  export interface MusicExploreSong extends _MusicExploreSongSourceContext.Raw {
    source_type: 'music_explore_song';
  }
  export interface Sfx extends _SfxSourceContext.Raw {
    source_type: 'sfx';
  }
}

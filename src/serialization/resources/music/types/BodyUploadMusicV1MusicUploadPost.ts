import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyUploadMusicV1MusicUploadPostRequest,
  bodyUploadMusicV1MusicUploadPostResponse,
} from '../../../../api/resources/music/types/BodyUploadMusicV1MusicUploadPost';
import type { UploadMusicRequestExtractCompositionPlan } from './UploadMusicRequestExtractCompositionPlan';

export const BodyUploadMusicV1MusicUploadPost: core.serialization.Schema<
  BodyUploadMusicV1MusicUploadPost.Raw,
  ElevenLabs.music.BodyUploadMusicV1MusicUploadPost
> = bodyUploadMusicV1MusicUploadPostResponse;

export declare namespace BodyUploadMusicV1MusicUploadPost {
  export interface Raw {
    file: core.file.Uploadable;
    extract_composition_plan?: UploadMusicRequestExtractCompositionPlan.Raw | null;
    with_timestamps?: boolean | null;
    with_waveform_visual?: boolean | null;
  }
}

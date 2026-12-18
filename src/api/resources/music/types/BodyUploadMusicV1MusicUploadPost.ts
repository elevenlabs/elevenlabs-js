import * as core from '../../../../core';
import {
  UploadMusicRequestExtractCompositionPlan,
  uploadMusicRequestExtractCompositionPlan,
} from './UploadMusicRequestExtractCompositionPlan';

export interface BodyUploadMusicV1MusicUploadPost {
  /** The audio file to upload. */
  file: core.file.Uploadable;
  /** Whether to generate and return the composition plan for the uploaded song. Pass a model id (`music_v1`, `music_v2` or `music_v2_5`) to control which composition plan format is returned. Passing `true`/`false` is deprecated; `true` defaults to the `music_v1` plan format. Enabling this will increase the latency. */
  extractCompositionPlan?: UploadMusicRequestExtractCompositionPlan;
  /** Whether to transcribe the uploaded song and return word-level timestamps. If True, the response will include words_timestamps but will increase the latency. */
  withTimestamps?: boolean;
  /** Whether to return the visual waveform of the uploaded song. */
  withWaveformVisual?: boolean;
}
/**
 * zurg schema for the BodyUploadMusicV1MusicUploadPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUploadMusicV1MusicUploadPost: core.serialization.Schema<
  any,
  BodyUploadMusicV1MusicUploadPost
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  extractCompositionPlan: core.serialization.property(
    'extract_composition_plan',
    core.serialization.lazy(() => uploadMusicRequestExtractCompositionPlan).optional(),
  ),
  withTimestamps: core.serialization.property(
    'with_timestamps',
    core.serialization.boolean().optional(),
  ),
  withWaveformVisual: core.serialization.property(
    'with_waveform_visual',
    core.serialization.boolean().optional(),
  ),
});
export const bodyUploadMusicV1MusicUploadPostResponse = bodyUploadMusicV1MusicUploadPost;
export const bodyUploadMusicV1MusicUploadPostRequest = bodyUploadMusicV1MusicUploadPost;

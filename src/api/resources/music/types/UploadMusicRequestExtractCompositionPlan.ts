import * as core from '../../../../core';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';

/**
 * Whether to generate and return the composition plan for the uploaded song. Pass a model id (`music_v1`, `music_v2` or `music_v2_5`) to control which composition plan format is returned. Passing `true`/`false` is deprecated; `true` defaults to the `music_v1` plan format. Enabling this will increase the latency.
 */
export type UploadMusicRequestExtractCompositionPlan = boolean | MusicModelId;

export const uploadMusicRequestExtractCompositionPlan: core.serialization.Schema<
  any,
  UploadMusicRequestExtractCompositionPlan
> = core.serialization.undiscriminatedUnion([
  core.serialization.boolean(),
  core.serialization.lazy(() => musicModelId),
]);
export const uploadMusicRequestExtractCompositionPlanResponse =
  uploadMusicRequestExtractCompositionPlan;
export const uploadMusicRequestExtractCompositionPlanRequest =
  uploadMusicRequestExtractCompositionPlan;

import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  uploadMusicRequestExtractCompositionPlanRequest,
  uploadMusicRequestExtractCompositionPlanResponse,
} from '../../../../api/resources/music/types/UploadMusicRequestExtractCompositionPlan';
import type { MusicModelId } from '../../../types/MusicModelId';

export const UploadMusicRequestExtractCompositionPlan: core.serialization.Schema<
  UploadMusicRequestExtractCompositionPlan.Raw,
  ElevenLabs.music.UploadMusicRequestExtractCompositionPlan
> = uploadMusicRequestExtractCompositionPlanResponse;

export declare namespace UploadMusicRequestExtractCompositionPlan {
  export type Raw = boolean | MusicModelId.Raw;
}

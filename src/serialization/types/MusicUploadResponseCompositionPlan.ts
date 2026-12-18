import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicUploadResponseCompositionPlanRequest,
  musicUploadResponseCompositionPlanResponse,
} from '../../api/types/MusicUploadResponseCompositionPlan';
import type { CompositionPlan } from './CompositionPlan';
import type { MusicPrompt } from './MusicPrompt';

export const MusicUploadResponseCompositionPlan: core.serialization.Schema<
  MusicUploadResponseCompositionPlan.Raw,
  ElevenLabs.MusicUploadResponseCompositionPlan
> = musicUploadResponseCompositionPlanResponse;

export declare namespace MusicUploadResponseCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  detailedMusicResponseCompositionPlanRequest,
  detailedMusicResponseCompositionPlanResponse,
} from '../../api/types/DetailedMusicResponseCompositionPlan';
import type { CompositionPlan } from './CompositionPlan';
import type { MusicPrompt } from './MusicPrompt';

export const DetailedMusicResponseCompositionPlan: core.serialization.Schema<
  DetailedMusicResponseCompositionPlan.Raw,
  ElevenLabs.DetailedMusicResponseCompositionPlan
> = detailedMusicResponseCompositionPlanResponse;

export declare namespace DetailedMusicResponseCompositionPlan {
  export type Raw = MusicPrompt.Raw | CompositionPlan.Raw;
}

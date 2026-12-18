import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clipAnimationRequest, clipAnimationResponse } from '../../api/types/ClipAnimation';
import type { ClipAnimationEnterEffect } from './ClipAnimationEnterEffect';
import type { ClipAnimationExitEffect } from './ClipAnimationExitEffect';

export const ClipAnimation: core.serialization.Schema<ClipAnimation.Raw, ElevenLabs.ClipAnimation> =
  clipAnimationResponse;

export declare namespace ClipAnimation {
  export interface Raw {
    enter_effect?: ClipAnimationEnterEffect.Raw | null;
    enter_duration_ms?: number | null;
    exit_effect?: ClipAnimationExitEffect.Raw | null;
    exit_duration_ms?: number | null;
  }
}

import * as core from '../../core';
import { ClipAnimationEnterEffect, clipAnimationEnterEffect } from './ClipAnimationEnterEffect';
import { ClipAnimationExitEffect, clipAnimationExitEffect } from './ClipAnimationExitEffect';

export interface ClipAnimation {
  enterEffect?: ClipAnimationEnterEffect;
  enterDurationMs?: number;
  exitEffect?: ClipAnimationExitEffect;
  exitDurationMs?: number;
}
/**
 * zurg schema for the ClipAnimation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clipAnimation: core.serialization.Schema<any, ClipAnimation> =
  core.serialization.object({
    enterEffect: core.serialization.property(
      'enter_effect',
      core.serialization.lazy(() => clipAnimationEnterEffect).optional(),
    ),
    enterDurationMs: core.serialization.property(
      'enter_duration_ms',
      core.serialization.number().optional(),
    ),
    exitEffect: core.serialization.property(
      'exit_effect',
      core.serialization.lazy(() => clipAnimationExitEffect).optional(),
    ),
    exitDurationMs: core.serialization.property(
      'exit_duration_ms',
      core.serialization.number().optional(),
    ),
  });
export const clipAnimationResponse = clipAnimation;
export const clipAnimationRequest = clipAnimation;

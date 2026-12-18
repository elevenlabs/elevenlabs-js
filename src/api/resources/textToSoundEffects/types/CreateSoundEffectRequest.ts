import * as core from '../../../../core';
import { SfxModelId, sfxModelId } from '../../../types/SfxModelId';
import { CreateSoundEffectRequest } from '../client/requests/CreateSoundEffectRequest';

export type { CreateSoundEffectRequest };
/**
 * zurg schema for the CreateSoundEffectRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createSoundEffectRequest = core.serialization.object({
  text: core.serialization.string(),
  loop: core.serialization.boolean().optional(),
  durationSeconds: core.serialization.property(
    'duration_seconds',
    core.serialization.number().optional(),
  ),
  promptInfluence: core.serialization.property(
    'prompt_influence',
    core.serialization.number().optional(),
  ),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => sfxModelId).optional(),
  ),
});
export const createSoundEffectRequestResponse = createSoundEffectRequest;
export const createSoundEffectRequestRequest = createSoundEffectRequest;

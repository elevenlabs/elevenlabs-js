import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  createSoundEffectRequestRequest,
  createSoundEffectRequestResponse,
} from '../../../../api/resources/textToSoundEffects/types/CreateSoundEffectRequest';
import type { SfxModelId } from '../../../types/SfxModelId';

export const CreateSoundEffectRequest: core.serialization.Schema<
  CreateSoundEffectRequest.Raw,
  ElevenLabs.textToSoundEffects.CreateSoundEffectRequest
> = createSoundEffectRequestResponse as unknown as core.serialization.Schema<
  CreateSoundEffectRequest.Raw,
  ElevenLabs.textToSoundEffects.CreateSoundEffectRequest
>;

export declare namespace CreateSoundEffectRequest {
  export interface Raw {
    text: string;
    loop?: boolean | null;
    duration_seconds?: number | null;
    prompt_influence?: number | null;
    model_id?: SfxModelId.Raw | null;
  }
}

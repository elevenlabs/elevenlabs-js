import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  effectsSpecInputRequest,
  effectsSpecInputResponse,
} from '../../api/types/EffectsSpecInput';

export const EffectsSpecInput: core.serialization.Schema<
  EffectsSpecInput.Raw,
  ElevenLabs.EffectsSpecInput
> = effectsSpecInputResponse;

export declare namespace EffectsSpecInput {
  export interface Raw {
    filter_preset_id?: string | null;
    distance?: number | null;
    environment_id?: string | null;
    background_noise_id?: string | null;
    send_level?: number | null;
    pan?: number | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  effectsSpecOutputRequest,
  effectsSpecOutputResponse,
} from '../../api/types/EffectsSpecOutput';

export const EffectsSpecOutput: core.serialization.Schema<
  EffectsSpecOutput.Raw,
  ElevenLabs.EffectsSpecOutput
> = effectsSpecOutputResponse;

export declare namespace EffectsSpecOutput {
  export interface Raw {
    filter_preset_id: string | null;
    distance: number;
    environment_id: string | null;
    background_noise_id: string | null;
    send_level: number;
    pan: number;
  }
}

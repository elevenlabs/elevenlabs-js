import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { modelRequest, modelResponse } from '../../api/types/Model';
import type { LanguageResponse } from './LanguageResponse';
import type { ModelRatesResponseModel } from './ModelRatesResponseModel';

export const Model: core.serialization.Schema<Model.Raw, ElevenLabs.Model> = modelResponse;

export declare namespace Model {
  export interface Raw {
    model_id: string;
    name?: string | null;
    can_be_finetuned?: boolean | null;
    can_do_text_to_speech?: boolean | null;
    can_do_voice_conversion?: boolean | null;
    can_use_style?: boolean | null;
    can_use_speaker_boost?: boolean | null;
    serves_pro_voices?: boolean | null;
    token_cost_factor?: number | null;
    description?: string | null;
    requires_alpha_access?: boolean | null;
    max_characters_request_free_user?: number | null;
    max_characters_request_subscribed_user?: number | null;
    maximum_text_length_per_request?: number | null;
    languages?: LanguageResponse.Raw[] | null;
    model_rates?: ModelRatesResponseModel.Raw | null;
    concurrency_group?: string | null;
  }
}

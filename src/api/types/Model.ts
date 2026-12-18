import * as core from '../../core';
import { LanguageResponse, languageResponse } from './LanguageResponse';
import { ModelRatesResponseModel, modelRatesResponseModel } from './ModelRatesResponseModel';

export interface Model {
  /** The unique identifier of the model. */
  modelId: string;
  /** The name of the model. */
  name?: string;
  /** Whether the model can be finetuned. */
  canBeFinetuned?: boolean;
  /** Whether the model can do text-to-speech. */
  canDoTextToSpeech?: boolean;
  /** Whether the model can do voice conversion. */
  canDoVoiceConversion?: boolean;
  /** Whether the model can use style. */
  canUseStyle?: boolean;
  /** Whether the model can use speaker boost. */
  canUseSpeakerBoost?: boolean;
  /** Whether the model serves pro voices. */
  servesProVoices?: boolean;
  /** The cost factor for the model. */
  tokenCostFactor?: number;
  /** The description of the model. */
  description?: string;
  /** Whether the model requires alpha access. */
  requiresAlphaAccess?: boolean;
  /** Deprecated. Not enforced; use `maximum_text_length_per_request` instead. */
  maxCharactersRequestFreeUser?: number;
  /** Deprecated. Not enforced; use `maximum_text_length_per_request` instead. */
  maxCharactersRequestSubscribedUser?: number;
  /** The maximum number of input text characters accepted per request for this model. Longer requests are rejected. */
  maximumTextLengthPerRequest?: number;
  /** The languages supported by the model. */
  languages?: LanguageResponse[];
  modelRates?: ModelRatesResponseModel;
  /** The concurrency group for the model. */
  concurrencyGroup?: string;
}
/**
 * zurg schema for the Model model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const model: core.serialization.Schema<any, Model> = core.serialization.object({
  modelId: core.serialization.property('model_id', core.serialization.string()),
  name: core.serialization.string().optional(),
  canBeFinetuned: core.serialization.property(
    'can_be_finetuned',
    core.serialization.boolean().optional(),
  ),
  canDoTextToSpeech: core.serialization.property(
    'can_do_text_to_speech',
    core.serialization.boolean().optional(),
  ),
  canDoVoiceConversion: core.serialization.property(
    'can_do_voice_conversion',
    core.serialization.boolean().optional(),
  ),
  canUseStyle: core.serialization.property(
    'can_use_style',
    core.serialization.boolean().optional(),
  ),
  canUseSpeakerBoost: core.serialization.property(
    'can_use_speaker_boost',
    core.serialization.boolean().optional(),
  ),
  servesProVoices: core.serialization.property(
    'serves_pro_voices',
    core.serialization.boolean().optional(),
  ),
  tokenCostFactor: core.serialization.property(
    'token_cost_factor',
    core.serialization.number().optional(),
  ),
  description: core.serialization.string().optional(),
  requiresAlphaAccess: core.serialization.property(
    'requires_alpha_access',
    core.serialization.boolean().optional(),
  ),
  maxCharactersRequestFreeUser: core.serialization.property(
    'max_characters_request_free_user',
    core.serialization.number().optional(),
  ),
  maxCharactersRequestSubscribedUser: core.serialization.property(
    'max_characters_request_subscribed_user',
    core.serialization.number().optional(),
  ),
  maximumTextLengthPerRequest: core.serialization.property(
    'maximum_text_length_per_request',
    core.serialization.number().optional(),
  ),
  languages: core.serialization.list(core.serialization.lazy(() => languageResponse)).optional(),
  modelRates: core.serialization.property(
    'model_rates',
    core.serialization.lazy(() => modelRatesResponseModel).optional(),
  ),
  concurrencyGroup: core.serialization.property(
    'concurrency_group',
    core.serialization.string().optional(),
  ),
});
export const modelResponse = model;
export const modelRequest = model;

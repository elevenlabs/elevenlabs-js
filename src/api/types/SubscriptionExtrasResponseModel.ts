import * as core from '../../core';
import {
  ModerationStatusResponseModel,
  moderationStatusResponseModel,
} from './ModerationStatusResponseModel';
import {
  SubscriptionUsageResponseModel,
  subscriptionUsageResponseModel,
} from './SubscriptionUsageResponseModel';

export interface SubscriptionExtrasResponseModel {
  /** The concurrency of the user. */
  concurrency: number;
  /** The Convai concurrency of the user. */
  convaiConcurrency: number;
  /** The Music concurrency of the user on enterprise plan. */
  enterpriseMusicConcurrency?: number;
  /** Custom total finetunes limit for the user. */
  musicFinetunesTotalLimit?: number;
  /** Custom monthly finetunes limit for the user. */
  musicFinetunesMonthlyLimit?: number;
  /** Custom finetunes concurrency limit for the user. */
  musicFinetunesConcurrencyLimit?: number;
  /** The Convai characters per minute of the user. This field is deprecated and will always return None. */
  convaiCharsPerMinute?: number;
  /** The Convai ASR characters per minute of the user. This field is deprecated and will always return None. */
  convaiAsrCharsPerMinute?: number;
  /** Whether the user's logging is disabled. */
  forceLoggingDisabled: boolean;
  /** Whether the user can request manual pro voice verification. */
  canRequestManualProVoiceVerification: boolean;
  /** Whether the user can bypass the voice captcha. */
  canBypassVoiceCaptcha: boolean;
  moderation: ModerationStatusResponseModel;
  /** The unused characters rolled over from the previous period. */
  unusedCharactersRolledOverFromPreviousPeriod?: number;
  /** The overused characters rolled over from the previous period. */
  overusedCharactersRolledOverFromPreviousPeriod?: number;
  /** Data on how the subscription is being used. */
  usage?: SubscriptionUsageResponseModel;
}
/**
 * zurg schema for the SubscriptionExtrasResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subscriptionExtrasResponseModel: core.serialization.Schema<
  any,
  SubscriptionExtrasResponseModel
> = core.serialization.object({
  concurrency: core.serialization.number(),
  convaiConcurrency: core.serialization.property('convai_concurrency', core.serialization.number()),
  enterpriseMusicConcurrency: core.serialization.property(
    'enterprise_music_concurrency',
    core.serialization.number().optional(),
  ),
  musicFinetunesTotalLimit: core.serialization.property(
    'music_finetunes_total_limit',
    core.serialization.number().optional(),
  ),
  musicFinetunesMonthlyLimit: core.serialization.property(
    'music_finetunes_monthly_limit',
    core.serialization.number().optional(),
  ),
  musicFinetunesConcurrencyLimit: core.serialization.property(
    'music_finetunes_concurrency_limit',
    core.serialization.number().optional(),
  ),
  convaiCharsPerMinute: core.serialization.property(
    'convai_chars_per_minute',
    core.serialization.number().optional(),
  ),
  convaiAsrCharsPerMinute: core.serialization.property(
    'convai_asr_chars_per_minute',
    core.serialization.number().optional(),
  ),
  forceLoggingDisabled: core.serialization.property(
    'force_logging_disabled',
    core.serialization.boolean(),
  ),
  canRequestManualProVoiceVerification: core.serialization.property(
    'can_request_manual_pro_voice_verification',
    core.serialization.boolean(),
  ),
  canBypassVoiceCaptcha: core.serialization.property(
    'can_bypass_voice_captcha',
    core.serialization.boolean(),
  ),
  moderation: core.serialization.lazy(() => moderationStatusResponseModel),
  unusedCharactersRolledOverFromPreviousPeriod: core.serialization.property(
    'unused_characters_rolled_over_from_previous_period',
    core.serialization.number().optional(),
  ),
  overusedCharactersRolledOverFromPreviousPeriod: core.serialization.property(
    'overused_characters_rolled_over_from_previous_period',
    core.serialization.number().optional(),
  ),
  usage: core.serialization.lazy(() => subscriptionUsageResponseModel).optional(),
});
export const subscriptionExtrasResponseModelResponse = subscriptionExtrasResponseModel;
export const subscriptionExtrasResponseModelRequest = subscriptionExtrasResponseModel;

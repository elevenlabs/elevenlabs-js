import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionExtrasResponseModelRequest,
  subscriptionExtrasResponseModelResponse,
} from '../../api/types/SubscriptionExtrasResponseModel';
import type { ModerationStatusResponseModel } from './ModerationStatusResponseModel';
import type { SubscriptionUsageResponseModel } from './SubscriptionUsageResponseModel';

export const SubscriptionExtrasResponseModel: core.serialization.Schema<
  SubscriptionExtrasResponseModel.Raw,
  ElevenLabs.SubscriptionExtrasResponseModel
> = subscriptionExtrasResponseModelResponse;

export declare namespace SubscriptionExtrasResponseModel {
  export interface Raw {
    concurrency: number;
    convai_concurrency: number;
    enterprise_music_concurrency?: number | null;
    music_finetunes_total_limit?: number | null;
    music_finetunes_monthly_limit?: number | null;
    music_finetunes_concurrency_limit?: number | null;
    convai_chars_per_minute?: number | null;
    convai_asr_chars_per_minute?: number | null;
    force_logging_disabled: boolean;
    can_request_manual_pro_voice_verification: boolean;
    can_bypass_voice_captcha: boolean;
    moderation: ModerationStatusResponseModel.Raw;
    unused_characters_rolled_over_from_previous_period?: number | null;
    overused_characters_rolled_over_from_previous_period?: number | null;
    usage?: SubscriptionUsageResponseModel.Raw | null;
  }
}

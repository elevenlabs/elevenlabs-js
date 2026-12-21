import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionUsageResponseModelRequest,
  subscriptionUsageResponseModelResponse,
} from '../../api/types/SubscriptionUsageResponseModel';

export const SubscriptionUsageResponseModel: core.serialization.Schema<
  SubscriptionUsageResponseModel.Raw,
  ElevenLabs.SubscriptionUsageResponseModel
> = subscriptionUsageResponseModelResponse;

export declare namespace SubscriptionUsageResponseModel {
  export interface Raw {
    rollover_credits_quota: number;
    subscription_cycle_credits_quota: number;
    manually_gifted_credits_quota: number;
    payg_credits_quota?: number | null;
    rollover_credits_used: number;
    subscription_cycle_credits_used: number;
    manually_gifted_credits_used: number;
    payg_credits_used?: number | null;
    paid_usage_based_credits_used: number;
    actual_reported_credits: number;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pendingSubscriptionSwitchResponseModelNextTier } from '../../api/types/PendingSubscriptionSwitchResponseModelNextTier';

export const PendingSubscriptionSwitchResponseModelNextTier: core.serialization.Schema<
  PendingSubscriptionSwitchResponseModelNextTier.Raw,
  ElevenLabs.PendingSubscriptionSwitchResponseModelNextTier
> = pendingSubscriptionSwitchResponseModelNextTier;

export declare namespace PendingSubscriptionSwitchResponseModelNextTier {
  export type Raw =
    | 'free'
    | 'starter'
    | 'go'
    | 'creator'
    | 'pro'
    | 'growing_business'
    | 'scale_2024_08_10'
    | 'grant_tier_1_2025_07_23'
    | 'grant_tier_2_2025_07_23'
    | 'grant'
    | 'trial'
    | 'enterprise';
}

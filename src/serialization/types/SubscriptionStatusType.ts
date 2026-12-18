import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subscriptionStatusType } from '../../api/types/SubscriptionStatusType';

export const SubscriptionStatusType: core.serialization.Schema<
  SubscriptionStatusType.Raw,
  ElevenLabs.SubscriptionStatusType
> = subscriptionStatusType;

export declare namespace SubscriptionStatusType {
  export type Raw = 'trialing' | 'active' | 'incomplete' | 'past_due' | 'free' | 'free_disabled';
}

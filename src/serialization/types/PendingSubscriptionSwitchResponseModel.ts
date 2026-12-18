import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pendingSubscriptionSwitchResponseModelRequest,
  pendingSubscriptionSwitchResponseModelResponse,
} from '../../api/types/PendingSubscriptionSwitchResponseModel';
import type { BillingPeriod } from './BillingPeriod';
import type { PendingSubscriptionSwitchResponseModelKind } from './PendingSubscriptionSwitchResponseModelKind';
import type { PendingSubscriptionSwitchResponseModelNextTier } from './PendingSubscriptionSwitchResponseModelNextTier';

export const PendingSubscriptionSwitchResponseModel: core.serialization.Schema<
  PendingSubscriptionSwitchResponseModel.Raw,
  ElevenLabs.PendingSubscriptionSwitchResponseModel
> = pendingSubscriptionSwitchResponseModelResponse as unknown as core.serialization.Schema<
  PendingSubscriptionSwitchResponseModel.Raw,
  ElevenLabs.PendingSubscriptionSwitchResponseModel
>;

export declare namespace PendingSubscriptionSwitchResponseModel {
  export interface Raw {
    kind?: PendingSubscriptionSwitchResponseModelKind.Raw | null;
    next_tier: PendingSubscriptionSwitchResponseModelNextTier.Raw;
    next_billing_period: BillingPeriod.Raw;
    timestamp_seconds: number;
  }
}

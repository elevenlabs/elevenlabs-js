import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspaceSubscriptionRequest,
  resellerWorkspaceSubscriptionResponse,
} from '../../api/types/ResellerWorkspaceSubscription';
import type { ResellerWorkspaceSubscriptionBillingPeriod } from './ResellerWorkspaceSubscriptionBillingPeriod';

export const ResellerWorkspaceSubscription: core.serialization.Schema<
  ResellerWorkspaceSubscription.Raw,
  ElevenLabs.ResellerWorkspaceSubscription
> = resellerWorkspaceSubscriptionResponse;

export declare namespace ResellerWorkspaceSubscription {
  export interface Raw {
    tier_id: string;
    subscription_price_usd?: number | null;
    billing_period: ResellerWorkspaceSubscriptionBillingPeriod.Raw | null;
    billing_period_end_unix: number;
    cancel_at_unix?: number | null;
    pending_downgrade_tier?: string | null;
    pending_downgrade_at_unix?: number | null;
  }
}

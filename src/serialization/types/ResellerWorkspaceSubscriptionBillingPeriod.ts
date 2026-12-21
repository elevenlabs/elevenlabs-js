import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWorkspaceSubscriptionBillingPeriod } from '../../api/types/ResellerWorkspaceSubscriptionBillingPeriod';

export const ResellerWorkspaceSubscriptionBillingPeriod: core.serialization.Schema<
  ResellerWorkspaceSubscriptionBillingPeriod.Raw,
  ElevenLabs.ResellerWorkspaceSubscriptionBillingPeriod
> = resellerWorkspaceSubscriptionBillingPeriod;

export declare namespace ResellerWorkspaceSubscriptionBillingPeriod {
  export type Raw = 'monthly_period' | 'annual_period';
}

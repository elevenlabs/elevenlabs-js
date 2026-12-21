import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { provisionResellerWorkspaceSubscriptionBillingPeriod } from '../../api/types/ProvisionResellerWorkspaceSubscriptionBillingPeriod';

export const ProvisionResellerWorkspaceSubscriptionBillingPeriod: core.serialization.Schema<
  ProvisionResellerWorkspaceSubscriptionBillingPeriod.Raw,
  ElevenLabs.ProvisionResellerWorkspaceSubscriptionBillingPeriod
> = provisionResellerWorkspaceSubscriptionBillingPeriod;

export declare namespace ProvisionResellerWorkspaceSubscriptionBillingPeriod {
  export type Raw = 'monthly_period' | 'annual_period';
}

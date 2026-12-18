import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  provisionResellerWorkspaceSubscriptionRequest,
  provisionResellerWorkspaceSubscriptionResponse,
} from '../../api/types/ProvisionResellerWorkspaceSubscription';
import type { ProvisionResellerWorkspaceSubscriptionBillingPeriod } from './ProvisionResellerWorkspaceSubscriptionBillingPeriod';

export const ProvisionResellerWorkspaceSubscription: core.serialization.Schema<
  ProvisionResellerWorkspaceSubscription.Raw,
  ElevenLabs.ProvisionResellerWorkspaceSubscription
> = provisionResellerWorkspaceSubscriptionResponse;

export declare namespace ProvisionResellerWorkspaceSubscription {
  export interface Raw {
    tier_id: string;
    billing_period?: ProvisionResellerWorkspaceSubscriptionBillingPeriod.Raw | null;
  }
}

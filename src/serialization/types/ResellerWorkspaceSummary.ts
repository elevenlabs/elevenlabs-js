import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspaceSummaryRequest,
  resellerWorkspaceSummaryResponse,
} from '../../api/types/ResellerWorkspaceSummary';
import type { ResellerWorkspaceSubscription } from './ResellerWorkspaceSubscription';

export const ResellerWorkspaceSummary: core.serialization.Schema<
  ResellerWorkspaceSummary.Raw,
  ElevenLabs.ResellerWorkspaceSummary
> = resellerWorkspaceSummaryResponse;

export declare namespace ResellerWorkspaceSummary {
  export interface Raw {
    workspace_id: string;
    business_name: string;
    metadata?: Record<string, string> | null;
    billing_tier: string | null;
    receptionist_count: number;
    calls_last_30_days: number;
    created_at_unix: number;
    subscription?: ResellerWorkspaceSubscription.Raw | null;
    charge_customer?: boolean | null;
    can_delete?: boolean | null;
    has_payment_issue?: boolean | null;
    owner_email?: string | null;
    onboarding_completed_at_unix?: number | null;
  }
}

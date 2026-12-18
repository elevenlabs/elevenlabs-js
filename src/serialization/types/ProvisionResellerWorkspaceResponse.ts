import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  provisionResellerWorkspaceResponseRequest,
  provisionResellerWorkspaceResponseResponse,
} from '../../api/types/ProvisionResellerWorkspaceResponse';
import type { ResellerWorkspaceSubscription } from './ResellerWorkspaceSubscription';
import type { TeamInviteResult } from './TeamInviteResult';

export const ProvisionResellerWorkspaceResponse: core.serialization.Schema<
  ProvisionResellerWorkspaceResponse.Raw,
  ElevenLabs.ProvisionResellerWorkspaceResponse
> = provisionResellerWorkspaceResponseResponse;

export declare namespace ProvisionResellerWorkspaceResponse {
  export interface Raw {
    workspace_id: string;
    business_name: string;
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
    metadata?: Record<string, string> | null;
    member_results?: TeamInviteResult.Raw[] | null;
  }
}

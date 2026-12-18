import * as core from '../../core';
import {
  ResellerWorkspaceSubscription,
  resellerWorkspaceSubscription,
} from './ResellerWorkspaceSubscription';
import { TeamInviteResult, teamInviteResult } from './TeamInviteResult';

export interface ProvisionResellerWorkspaceResponse {
  workspaceId: string;
  businessName: string;
  billingTier?: string;
  receptionistCount: number;
  callsLast30Days: number;
  createdAtUnix: number;
  /** The reseller-managed subscription, when this workspace has one. None means the reseller sells nothing here: no tier is assigned yet, or the workspace pays for its own subscription (see charge_customer). */
  subscription?: ResellerWorkspaceSubscription;
  /** The workspace pays for its own subscription, so its tier can't be assigned or changed here. */
  chargeCustomer?: boolean;
  /** Whether this workspace can be soft-deleted. Standard billing requires it to have no paid plan or ongoing Stripe subscription. */
  canDelete?: boolean;
  /** A charge for this workspace is unpaid. Assigning or changing a tier is refused until it clears, so surface it rather than letting it fail. */
  hasPaymentIssue?: boolean;
  /** The customer's main contact: the email of the workspace's earliest admin that is a person. None until someone invited as admin joins. */
  ownerEmail?: string;
  /** When onboarding finished. Until then the onboarding wizard may replace or remove the workspace's business data. */
  onboardingCompletedAtUnix?: number;
  /** Your own key-value pairs for the workspace. */
  metadata?: Record<string, string>;
  memberResults?: TeamInviteResult[];
}
/**
 * zurg schema for the ProvisionResellerWorkspaceResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const provisionResellerWorkspaceResponse: core.serialization.Schema<
  any,
  ProvisionResellerWorkspaceResponse
> = core.serialization.object({
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  businessName: core.serialization.property('business_name', core.serialization.string()),
  billingTier: core.serialization.property('billing_tier', core.serialization.string().optional()),
  receptionistCount: core.serialization.property('receptionist_count', core.serialization.number()),
  callsLast30Days: core.serialization.property('calls_last_30_days', core.serialization.number()),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  subscription: core.serialization.lazy(() => resellerWorkspaceSubscription).optional(),
  chargeCustomer: core.serialization.property(
    'charge_customer',
    core.serialization.boolean().optional(),
  ),
  canDelete: core.serialization.property('can_delete', core.serialization.boolean().optional()),
  hasPaymentIssue: core.serialization.property(
    'has_payment_issue',
    core.serialization.boolean().optional(),
  ),
  ownerEmail: core.serialization.property('owner_email', core.serialization.string().optional()),
  onboardingCompletedAtUnix: core.serialization.property(
    'onboarding_completed_at_unix',
    core.serialization.number().optional(),
  ),
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  memberResults: core.serialization.property(
    'member_results',
    core.serialization.list(core.serialization.lazy(() => teamInviteResult)).optional(),
  ),
});
export const provisionResellerWorkspaceResponseResponse = provisionResellerWorkspaceResponse;
export const provisionResellerWorkspaceResponseRequest = provisionResellerWorkspaceResponse;

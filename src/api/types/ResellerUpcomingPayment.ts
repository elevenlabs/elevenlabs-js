import * as core from '../../core';
import {
  ResellerWorkspaceSubscription,
  resellerWorkspaceSubscription,
} from './ResellerWorkspaceSubscription';

/**
 * A workspace's next renewal, estimated before its invoice is created.
 */
export interface ResellerUpcomingPayment {
  workspaceId: string;
  workspaceName: string;
  /** A reseller-managed paid subscription, as the reseller can act on it.

Present only for a workspace the reseller actually sells to: untiered and
trial workspaces have no subscription to change or end, and are assigned to
instead. */
  subscription: ResellerWorkspaceSubscription;
  /** The plan the renewal charges upfront: the pending downgrade's tier when there is one. */
  planUsd: number;
  /** This period's usage beyond its included minutes so far, charged at the renewal and still growing. */
  overageSoFarUsd: number;
}
/**
 * zurg schema for the ResellerUpcomingPayment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerUpcomingPayment: core.serialization.Schema<any, ResellerUpcomingPayment> =
  core.serialization.object({
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
    workspaceName: core.serialization.property('workspace_name', core.serialization.string()),
    subscription: core.serialization.lazy(() => resellerWorkspaceSubscription),
    planUsd: core.serialization.property('plan_usd', core.serialization.number()),
    overageSoFarUsd: core.serialization.property('overage_so_far_usd', core.serialization.number()),
  });
export const resellerUpcomingPaymentResponse = resellerUpcomingPayment;
export const resellerUpcomingPaymentRequest = resellerUpcomingPayment;

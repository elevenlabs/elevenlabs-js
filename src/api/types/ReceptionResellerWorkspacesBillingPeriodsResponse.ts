import * as core from '../../core';
import {
  ReceptionResellerWorkspaceBillingPeriods,
  receptionResellerWorkspaceBillingPeriods,
} from './ReceptionResellerWorkspaceBillingPeriods';

export interface ReceptionResellerWorkspacesBillingPeriodsResponse {
  workspaces: ReceptionResellerWorkspaceBillingPeriods[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the ReceptionResellerWorkspacesBillingPeriodsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionResellerWorkspacesBillingPeriodsResponse: core.serialization.Schema<
  any,
  ReceptionResellerWorkspacesBillingPeriodsResponse
> = core.serialization.object({
  workspaces: core.serialization.list(
    core.serialization.lazy(() => receptionResellerWorkspaceBillingPeriods),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const receptionResellerWorkspacesBillingPeriodsResponseResponse =
  receptionResellerWorkspacesBillingPeriodsResponse;
export const receptionResellerWorkspacesBillingPeriodsResponseRequest =
  receptionResellerWorkspacesBillingPeriodsResponse;

import * as core from '../../core';
import {
  ReceptionResellerBillingPeriod,
  receptionResellerBillingPeriod,
} from './ReceptionResellerBillingPeriod';

export interface ReceptionResellerWorkspaceBillingPeriods {
  workspaceId: string;
  businessName: string;
  /** Your own key-value pairs for the workspace. */
  metadata?: Record<string, string>;
  /** Closed periods, newest first. */
  periods: ReceptionResellerBillingPeriod[];
}
/**
 * zurg schema for the ReceptionResellerWorkspaceBillingPeriods model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionResellerWorkspaceBillingPeriods: core.serialization.Schema<
  any,
  ReceptionResellerWorkspaceBillingPeriods
> = core.serialization.object({
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  businessName: core.serialization.property('business_name', core.serialization.string()),
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  periods: core.serialization.list(core.serialization.lazy(() => receptionResellerBillingPeriod)),
});
export const receptionResellerWorkspaceBillingPeriodsResponse =
  receptionResellerWorkspaceBillingPeriods;
export const receptionResellerWorkspaceBillingPeriodsRequest =
  receptionResellerWorkspaceBillingPeriods;

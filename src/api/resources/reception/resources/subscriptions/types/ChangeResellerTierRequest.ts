import * as core from '../../../../../../core';
import {
  ChangeResellerTierRequestBillingPeriod,
  changeResellerTierRequestBillingPeriod,
} from './ChangeResellerTierRequestBillingPeriod';

/**
 * Move a workspace to another of the reseller's tiers.
 */
export interface ChangeResellerTierRequest {
  tierId: string;
  billingPeriod?: ChangeResellerTierRequestBillingPeriod;
  /** Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key. */
  idempotencyKey?: string;
}
/**
 * zurg schema for the ChangeResellerTierRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const changeResellerTierRequest: core.serialization.Schema<any, ChangeResellerTierRequest> =
  core.serialization.object({
    tierId: core.serialization.property('tier_id', core.serialization.string()),
    billingPeriod: core.serialization.property(
      'billing_period',
      core.serialization.lazy(() => changeResellerTierRequestBillingPeriod).optional(),
    ),
    idempotencyKey: core.serialization.property(
      'idempotency_key',
      core.serialization.string().optional(),
    ),
  });
export const changeResellerTierRequestResponse = changeResellerTierRequest;
export const changeResellerTierRequestRequest = changeResellerTierRequest;

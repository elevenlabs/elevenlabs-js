import * as core from '../../../../../../core';
import {
  AssignResellerTierRequestBillingPeriod,
  assignResellerTierRequestBillingPeriod,
} from './AssignResellerTierRequestBillingPeriod';

/**
 * Put a workspace with no subscription onto one of the reseller's tiers.
 */
export interface AssignResellerTierRequest {
  tierId: string;
  billingPeriod?: AssignResellerTierRequestBillingPeriod;
  /** Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key. */
  idempotencyKey?: string;
}
/**
 * zurg schema for the AssignResellerTierRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assignResellerTierRequest: core.serialization.Schema<any, AssignResellerTierRequest> =
  core.serialization.object({
    tierId: core.serialization.property('tier_id', core.serialization.string()),
    billingPeriod: core.serialization.property(
      'billing_period',
      core.serialization.lazy(() => assignResellerTierRequestBillingPeriod).optional(),
    ),
    idempotencyKey: core.serialization.property(
      'idempotency_key',
      core.serialization.string().optional(),
    ),
  });
export const assignResellerTierRequestResponse = assignResellerTierRequest;
export const assignResellerTierRequestRequest = assignResellerTierRequest;

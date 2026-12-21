import * as core from '../../core';
import {
  ResellerChannelPoolCounter,
  resellerChannelPoolCounter,
} from './ResellerChannelPoolCounter';

export interface ResellerPeriodCounters {
  /** Null on a per-channel tier. */
  creditsUsed?: number;
  /** Credits past the allowance billed as overage; null on a per-channel tier. */
  overageCredits?: number;
  channelPools: ResellerChannelPoolCounter[];
}
/**
 * zurg schema for the ResellerPeriodCounters model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerPeriodCounters: core.serialization.Schema<any, ResellerPeriodCounters> =
  core.serialization.object({
    creditsUsed: core.serialization.property(
      'credits_used',
      core.serialization.number().optional(),
    ),
    overageCredits: core.serialization.property(
      'overage_credits',
      core.serialization.number().optional(),
    ),
    channelPools: core.serialization.property(
      'channel_pools',
      core.serialization.list(core.serialization.lazy(() => resellerChannelPoolCounter)),
    ),
  });
export const resellerPeriodCountersResponse = resellerPeriodCounters;
export const resellerPeriodCountersRequest = resellerPeriodCounters;

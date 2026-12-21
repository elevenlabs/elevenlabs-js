import * as core from '../../core';
import {
  ResellerChannelPoolAllowance,
  resellerChannelPoolAllowance,
} from './ResellerChannelPoolAllowance';

export interface ResellerPeriodTier {
  tierId: string;
  tierName: string;
  /** Credits the shared pool granted, rollover included; null on a per-channel tier. */
  credits?: number;
  /** Allowances per channel; empty on a shared-pool tier. */
  channelPools: ResellerChannelPoolAllowance[];
}
/**
 * zurg schema for the ResellerPeriodTier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerPeriodTier: core.serialization.Schema<any, ResellerPeriodTier> =
  core.serialization.object({
    tierId: core.serialization.property('tier_id', core.serialization.string()),
    tierName: core.serialization.property('tier_name', core.serialization.string()),
    credits: core.serialization.number().optional(),
    channelPools: core.serialization.property(
      'channel_pools',
      core.serialization.list(core.serialization.lazy(() => resellerChannelPoolAllowance)),
    ),
  });
export const resellerPeriodTierResponse = resellerPeriodTier;
export const resellerPeriodTierRequest = resellerPeriodTier;

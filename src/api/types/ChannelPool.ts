import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';

/**
 * An allowance; each of its channels draws one unit per minute or message.
 */
export interface ChannelPool {
  channels: UsageChannel[];
  /** Minutes for voice pools, messages for chat. */
  includedUnits: number;
  /** Shown per minute or message past the allowance; never billed by us. Null for a hard cap. */
  overagePricePerUnitUsd?: number;
}
/**
 * zurg schema for the ChannelPool model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const channelPool: core.serialization.Schema<any, ChannelPool> = core.serialization.object({
  channels: core.serialization.list(core.serialization.lazy(() => usageChannel)),
  includedUnits: core.serialization.property('included_units', core.serialization.number()),
  overagePricePerUnitUsd: core.serialization.property(
    'overage_price_per_unit_usd',
    core.serialization.number().optional(),
  ),
});
export const channelPoolResponse = channelPool;
export const channelPoolRequest = channelPool;

import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';

export interface ResellerChannelPoolAllowance {
  channels: UsageChannel[];
  /** Minutes, or messages for chat. */
  includedUnits: number;
}
/**
 * zurg schema for the ResellerChannelPoolAllowance model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerChannelPoolAllowance: core.serialization.Schema<
  any,
  ResellerChannelPoolAllowance
> = core.serialization.object({
  channels: core.serialization.list(core.serialization.lazy(() => usageChannel)),
  includedUnits: core.serialization.property('included_units', core.serialization.number()),
});
export const resellerChannelPoolAllowanceResponse = resellerChannelPoolAllowance;
export const resellerChannelPoolAllowanceRequest = resellerChannelPoolAllowance;

import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';

export interface ResellerChannelPoolCounter {
  channels: UsageChannel[];
  /** Minutes, or messages for chat. */
  unitsUsed: number;
}
/**
 * zurg schema for the ResellerChannelPoolCounter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerChannelPoolCounter: core.serialization.Schema<
  any,
  ResellerChannelPoolCounter
> = core.serialization.object({
  channels: core.serialization.list(core.serialization.lazy(() => usageChannel)),
  unitsUsed: core.serialization.property('units_used', core.serialization.number()),
});
export const resellerChannelPoolCounterResponse = resellerChannelPoolCounter;
export const resellerChannelPoolCounterRequest = resellerChannelPoolCounter;

import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';

export interface ResellerChannelUsage {
  channel: UsageChannel;
  /** Minutes, or messages for chat_message. */
  quantity: number;
}
/**
 * zurg schema for the ResellerChannelUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerChannelUsage: core.serialization.Schema<any, ResellerChannelUsage> =
  core.serialization.object({
    channel: core.serialization.lazy(() => usageChannel),
    quantity: core.serialization.number(),
  });
export const resellerChannelUsageResponse = resellerChannelUsage;
export const resellerChannelUsageRequest = resellerChannelUsage;

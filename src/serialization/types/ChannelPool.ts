import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { channelPoolRequest, channelPoolResponse } from '../../api/types/ChannelPool';
import type { UsageChannel } from './UsageChannel';

export const ChannelPool: core.serialization.Schema<ChannelPool.Raw, ElevenLabs.ChannelPool> =
  channelPoolResponse;

export declare namespace ChannelPool {
  export interface Raw {
    channels: UsageChannel.Raw[];
    included_units: number;
    overage_price_per_unit_usd?: number | null;
  }
}

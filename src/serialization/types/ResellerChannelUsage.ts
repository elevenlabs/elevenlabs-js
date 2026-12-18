import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerChannelUsageRequest,
  resellerChannelUsageResponse,
} from '../../api/types/ResellerChannelUsage';
import type { UsageChannel } from './UsageChannel';

export const ResellerChannelUsage: core.serialization.Schema<
  ResellerChannelUsage.Raw,
  ElevenLabs.ResellerChannelUsage
> = resellerChannelUsageResponse;

export declare namespace ResellerChannelUsage {
  export interface Raw {
    channel: UsageChannel.Raw;
    quantity: number;
  }
}

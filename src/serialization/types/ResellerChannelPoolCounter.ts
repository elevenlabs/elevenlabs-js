import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerChannelPoolCounterRequest,
  resellerChannelPoolCounterResponse,
} from '../../api/types/ResellerChannelPoolCounter';
import type { UsageChannel } from './UsageChannel';

export const ResellerChannelPoolCounter: core.serialization.Schema<
  ResellerChannelPoolCounter.Raw,
  ElevenLabs.ResellerChannelPoolCounter
> = resellerChannelPoolCounterResponse;

export declare namespace ResellerChannelPoolCounter {
  export interface Raw {
    channels: UsageChannel.Raw[];
    units_used: number;
  }
}

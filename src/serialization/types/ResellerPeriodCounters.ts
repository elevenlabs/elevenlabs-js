import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerPeriodCountersRequest,
  resellerPeriodCountersResponse,
} from '../../api/types/ResellerPeriodCounters';
import type { ResellerChannelPoolCounter } from './ResellerChannelPoolCounter';

export const ResellerPeriodCounters: core.serialization.Schema<
  ResellerPeriodCounters.Raw,
  ElevenLabs.ResellerPeriodCounters
> = resellerPeriodCountersResponse;

export declare namespace ResellerPeriodCounters {
  export interface Raw {
    credits_used: number | null;
    overage_credits: number | null;
    channel_pools: ResellerChannelPoolCounter.Raw[];
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerPeriodTierRequest,
  resellerPeriodTierResponse,
} from '../../api/types/ResellerPeriodTier';
import type { ResellerChannelPoolAllowance } from './ResellerChannelPoolAllowance';

export const ResellerPeriodTier: core.serialization.Schema<
  ResellerPeriodTier.Raw,
  ElevenLabs.ResellerPeriodTier
> = resellerPeriodTierResponse;

export declare namespace ResellerPeriodTier {
  export interface Raw {
    tier_id: string;
    tier_name: string;
    credits: number | null;
    channel_pools: ResellerChannelPoolAllowance.Raw[];
  }
}

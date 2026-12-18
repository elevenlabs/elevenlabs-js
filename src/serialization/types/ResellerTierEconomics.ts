import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerTierEconomicsRequest,
  resellerTierEconomicsResponse,
} from '../../api/types/ResellerTierEconomics';
import type { ChannelPool } from './ChannelPool';

export const ResellerTierEconomics: core.serialization.Schema<
  ResellerTierEconomics.Raw,
  ElevenLabs.ResellerTierEconomics
> = resellerTierEconomicsResponse;

export declare namespace ResellerTierEconomics {
  export interface Raw {
    monthly_price_usd: number;
    annual_price_usd: number | null;
    included_minutes_per_month: number;
    channel_pools?: ChannelPool.Raw[] | null;
    overage_price_per_minute_usd: number | null;
    max_phone_numbers: number;
    concurrent_calls: number;
    max_active_locations: number;
    max_customer_facing_agents: number;
    max_team_members: number;
    assistant_daily_messages: number;
  }
}

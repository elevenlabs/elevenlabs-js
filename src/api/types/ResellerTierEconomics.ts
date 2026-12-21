import * as core from '../../core';
import { ChannelPool, channelPool } from './ChannelPool';

/**
 * A tier's prices and the limits shown on its tier card.
 */
export interface ResellerTierEconomics {
  /** What one month is sold for. */
  monthlyPriceUsd: number;
  /** What a year up front is sold for. Null for the trial. */
  annualPriceUsd?: number;
  /** Phone minutes included each month. A web minute draws half a minute, a chat message a tenth. 0 when channel_pools is set. */
  includedMinutesPerMonth: number;
  /** Monthly allowances per channel, in place of the included minutes, counted in minutes or messages, each with its overage price or none for a hard cap. Empty when the tier has included minutes. */
  channelPools?: ChannelPool[];
  /** Charged per minute past the included ones. Null for the trial and when channel_pools is set. */
  overagePricePerMinuteUsd?: number;
  /** Phone numbers a workspace on this tier can hold at once. */
  maxPhoneNumbers: number;
  /** Calls a workspace on this tier can take at the same time. */
  concurrentCalls: number;
  /** Business locations a workspace on this tier can have active. */
  maxActiveLocations: number;
  /** Receptionists a workspace on this tier can have active. */
  maxCustomerFacingAgents: number;
  /** Team members a workspace on this tier can have, counting pending invites. */
  maxTeamMembers: number;
  /** Messages the owner can send the Assistant each day. */
  assistantDailyMessages: number;
}
/**
 * zurg schema for the ResellerTierEconomics model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerTierEconomics: core.serialization.Schema<any, ResellerTierEconomics> =
  core.serialization.object({
    monthlyPriceUsd: core.serialization.property('monthly_price_usd', core.serialization.number()),
    annualPriceUsd: core.serialization.property(
      'annual_price_usd',
      core.serialization.number().optional(),
    ),
    includedMinutesPerMonth: core.serialization.property(
      'included_minutes_per_month',
      core.serialization.number(),
    ),
    channelPools: core.serialization.property(
      'channel_pools',
      core.serialization.list(core.serialization.lazy(() => channelPool)).optional(),
    ),
    overagePricePerMinuteUsd: core.serialization.property(
      'overage_price_per_minute_usd',
      core.serialization.number().optional(),
    ),
    maxPhoneNumbers: core.serialization.property('max_phone_numbers', core.serialization.number()),
    concurrentCalls: core.serialization.property('concurrent_calls', core.serialization.number()),
    maxActiveLocations: core.serialization.property(
      'max_active_locations',
      core.serialization.number(),
    ),
    maxCustomerFacingAgents: core.serialization.property(
      'max_customer_facing_agents',
      core.serialization.number(),
    ),
    maxTeamMembers: core.serialization.property('max_team_members', core.serialization.number()),
    assistantDailyMessages: core.serialization.property(
      'assistant_daily_messages',
      core.serialization.number(),
    ),
  });
export const resellerTierEconomicsResponse = resellerTierEconomics;
export const resellerTierEconomicsRequest = resellerTierEconomics;

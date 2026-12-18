import * as core from '../../core';

export interface AgentCallLimits {
  /** The maximum number of concurrent conversations. -1 indicates that there is no maximum */
  agentConcurrencyLimit?: number;
  /** The maximum number of conversations per day. -1 indicates that there is no maximum */
  dailyLimit?: number;
  /** Whether to enable bursting. If true, exceeding workspace concurrency limit will be allowed up to 3 times the limit. Calls will be charged at double rate when exceeding the limit. */
  burstingEnabled?: boolean;
}
/**
 * zurg schema for the AgentCallLimits model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentCallLimits: core.serialization.Schema<any, AgentCallLimits> =
  core.serialization.object({
    agentConcurrencyLimit: core.serialization.property(
      'agent_concurrency_limit',
      core.serialization.number().optional(),
    ),
    dailyLimit: core.serialization.property('daily_limit', core.serialization.number().optional()),
    burstingEnabled: core.serialization.property(
      'bursting_enabled',
      core.serialization.boolean().optional(),
    ),
  });
export const agentCallLimitsResponse = agentCallLimits;
export const agentCallLimitsRequest = agentCallLimits;

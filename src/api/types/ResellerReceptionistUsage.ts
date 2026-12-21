import * as core from '../../core';
import { ResellerChannelUsage, resellerChannelUsage } from './ResellerChannelUsage';
import { ResellerLlmTokenUsage, resellerLlmTokenUsage } from './ResellerLlmTokenUsage';

export interface ResellerReceptionistUsage {
  channels: ResellerChannelUsage[];
  llmTokens: ResellerLlmTokenUsage[];
  /** The receptionist; null for usage recorded before receptionists were stored. */
  agentId?: string;
}
/**
 * zurg schema for the ResellerReceptionistUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerReceptionistUsage: core.serialization.Schema<any, ResellerReceptionistUsage> =
  core.serialization.object({
    channels: core.serialization.list(core.serialization.lazy(() => resellerChannelUsage)),
    llmTokens: core.serialization.property(
      'llm_tokens',
      core.serialization.list(core.serialization.lazy(() => resellerLlmTokenUsage)),
    ),
    agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  });
export const resellerReceptionistUsageResponse = resellerReceptionistUsage;
export const resellerReceptionistUsageRequest = resellerReceptionistUsage;

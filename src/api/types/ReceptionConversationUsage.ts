import * as core from '../../core';
import { ResellerChannelUsage, resellerChannelUsage } from './ResellerChannelUsage';
import { ResellerLlmTokenUsage, resellerLlmTokenUsage } from './ResellerLlmTokenUsage';
import { ReceptionUsageState, receptionUsageState } from './ReceptionUsageState';

/**
 * The conversation's usage, in the same shape as the usage API.
 */
export interface ReceptionConversationUsage {
  channels: ResellerChannelUsage[];
  llmTokens: ResellerLlmTokenUsage[];
  /** Where the usage stood against the plan's allowance; null when the conversation drew nothing or ended before this was recorded. */
  state?: ReceptionUsageState;
}
/**
 * zurg schema for the ReceptionConversationUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationUsage: core.serialization.Schema<
  any,
  ReceptionConversationUsage
> = core.serialization.object({
  channels: core.serialization.list(core.serialization.lazy(() => resellerChannelUsage)),
  llmTokens: core.serialization.property(
    'llm_tokens',
    core.serialization.list(core.serialization.lazy(() => resellerLlmTokenUsage)),
  ),
  state: core.serialization.lazy(() => receptionUsageState).optional(),
});
export const receptionConversationUsageResponse = receptionConversationUsage;
export const receptionConversationUsageRequest = receptionConversationUsage;

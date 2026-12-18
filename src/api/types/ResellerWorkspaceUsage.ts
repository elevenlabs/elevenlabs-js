import * as core from '../../core';
import { ResellerChannelUsage, resellerChannelUsage } from './ResellerChannelUsage';
import { ResellerLlmTokenUsage, resellerLlmTokenUsage } from './ResellerLlmTokenUsage';
import { ResellerReceptionistUsage, resellerReceptionistUsage } from './ResellerReceptionistUsage';

export interface ResellerWorkspaceUsage {
  channels: ResellerChannelUsage[];
  llmTokens: ResellerLlmTokenUsage[];
  workspaceId: string;
  businessName: string;
  /** Your own key-value pairs for the workspace. */
  metadata?: Record<string, string>;
  /** Numbers assigned to the business's receptionists now. */
  phoneNumbers: string[];
  /** The business's totals split by receptionist. */
  receptionists: ResellerReceptionistUsage[];
}
/**
 * zurg schema for the ResellerWorkspaceUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspaceUsage: core.serialization.Schema<any, ResellerWorkspaceUsage> =
  core.serialization.object({
    channels: core.serialization.list(core.serialization.lazy(() => resellerChannelUsage)),
    llmTokens: core.serialization.property(
      'llm_tokens',
      core.serialization.list(core.serialization.lazy(() => resellerLlmTokenUsage)),
    ),
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
    businessName: core.serialization.property('business_name', core.serialization.string()),
    metadata: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
    phoneNumbers: core.serialization.property(
      'phone_numbers',
      core.serialization.list(core.serialization.string()),
    ),
    receptionists: core.serialization.list(
      core.serialization.lazy(() => resellerReceptionistUsage),
    ),
  });
export const resellerWorkspaceUsageResponse = resellerWorkspaceUsage;
export const resellerWorkspaceUsageRequest = resellerWorkspaceUsage;

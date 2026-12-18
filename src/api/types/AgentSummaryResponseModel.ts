import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AgentSummaryResponseModel {
  /** The ID of the agent */
  agentId: string;
  /** The name of the agent */
  name: string;
  /** Voice ID assigned to this agent */
  voiceId: string;
  /** Agent tags used to categorize the agent */
  tags: string[];
  /** The creation time of the agent in unix seconds */
  createdAtUnixSecs: number;
  /** The last time the agent's main branch or agent-level settings were updated, in unix seconds */
  updatedAtUnixSecs: number;
  accessInfo: ResourceAccessInfo;
  /** The time of the most recent call in unix seconds, null if no calls have been made */
  lastCallTimeUnixSecs?: number;
  /** Whether the agent is archived */
  archived?: boolean;
}
/**
 * zurg schema for the AgentSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSummaryResponseModel: core.serialization.Schema<any, AgentSummaryResponseModel> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    name: core.serialization.string(),
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    tags: core.serialization.list(core.serialization.string()),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo),
    ),
    lastCallTimeUnixSecs: core.serialization.property(
      'last_call_time_unix_secs',
      core.serialization.number().optional(),
    ),
    archived: core.serialization.boolean().optional(),
  });
export const agentSummaryResponseModelResponse = agentSummaryResponseModel;
export const agentSummaryResponseModelRequest = agentSummaryResponseModel;

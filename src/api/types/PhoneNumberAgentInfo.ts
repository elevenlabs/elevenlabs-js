import * as core from '../../core';

export interface PhoneNumberAgentInfo {
  /** The ID of the agent */
  agentId: string;
  /** The name of the agent */
  agentName: string;
  /** Environment to use for resolving environment variables on calls to this number. */
  environment?: string;
  /** Agent branch to use for calls to this number. */
  branchId?: string;
}
/**
 * zurg schema for the PhoneNumberAgentInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneNumberAgentInfo: core.serialization.Schema<any, PhoneNumberAgentInfo> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    agentName: core.serialization.property('agent_name', core.serialization.string()),
    environment: core.serialization.string().optional(),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  });
export const phoneNumberAgentInfoResponse = phoneNumberAgentInfo;
export const phoneNumberAgentInfoRequest = phoneNumberAgentInfo;

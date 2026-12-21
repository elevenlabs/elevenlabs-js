import * as core from '../../../../core';
import { ConversationalConfig, conversationalConfig } from '../../../types/ConversationalConfig';
import {
  AgentPlatformSettingsRequestModel,
  agentPlatformSettingsRequestModel,
} from '../../../types/AgentPlatformSettingsRequestModel';
import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../types/AgentWorkflowRequestModel';
import { ProcedureVersionRef, procedureVersionRef } from '../../../types/ProcedureVersionRef';
import { UpdateAgentRequest } from '../client/requests/UpdateAgentRequest';

export type { UpdateAgentRequest };
/**
 * zurg schema for the UpdateAgentRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAgentRequest = core.serialization.object({
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.lazy(() => conversationalConfig).optional(),
  ),
  platformSettings: core.serialization.property(
    'platform_settings',
    core.serialization.lazy(() => agentPlatformSettingsRequestModel).optional(),
  ),
  workflow: core.serialization.lazy(() => agentWorkflowRequestModel).optional(),
  name: core.serialization.string().optional(),
  tags: core.serialization.list(core.serialization.string()).optional(),
  versionDescription: core.serialization.property(
    'version_description',
    core.serialization.string().optional(),
  ),
  procedures: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => procedureVersionRef),
    )
    .optional(),
});
export const updateAgentRequestResponse = updateAgentRequest;
export const updateAgentRequestRequest = updateAgentRequest;

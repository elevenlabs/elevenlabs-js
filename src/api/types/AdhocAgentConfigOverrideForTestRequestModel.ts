import * as core from '../../core';
import { ConversationalConfig, conversationalConfig } from './ConversationalConfig';
import {
  AgentPlatformSettingsRequestModel,
  agentPlatformSettingsRequestModel,
} from './AgentPlatformSettingsRequestModel';
import { AgentWorkflowRequestModel, agentWorkflowRequestModel } from './AgentWorkflowRequestModel';

export interface AdhocAgentConfigOverrideForTestRequestModel {
  conversationConfig?: ConversationalConfig;
  platformSettings?: AgentPlatformSettingsRequestModel;
  /** A workflow to run instead of the agent's. It replaces the agent's workflow whole. */
  workflow?: AgentWorkflowRequestModel;
}
/**
 * zurg schema for the AdhocAgentConfigOverrideForTestRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const adhocAgentConfigOverrideForTestRequestModel: core.serialization.Schema<
  any,
  AdhocAgentConfigOverrideForTestRequestModel
> = core.serialization.object({
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.lazy(() => conversationalConfig).optional(),
  ),
  platformSettings: core.serialization.property(
    'platform_settings',
    core.serialization.lazy(() => agentPlatformSettingsRequestModel).optional(),
  ),
  workflow: core.serialization.lazy(() => agentWorkflowRequestModel).optional(),
});
export const adhocAgentConfigOverrideForTestRequestModelResponse =
  adhocAgentConfigOverrideForTestRequestModel;
export const adhocAgentConfigOverrideForTestRequestModelRequest =
  adhocAgentConfigOverrideForTestRequestModel;

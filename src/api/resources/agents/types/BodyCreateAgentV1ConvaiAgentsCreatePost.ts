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
import { BodyCreateAgentV1ConvaiAgentsCreatePost } from '../client/requests/BodyCreateAgentV1ConvaiAgentsCreatePost';

export type { BodyCreateAgentV1ConvaiAgentsCreatePost };
/**
 * zurg schema for the BodyCreateAgentV1ConvaiAgentsCreatePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateAgentV1ConvaiAgentsCreatePost = core.serialization.object({
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.lazy(() => conversationalConfig),
  ),
  platformSettings: core.serialization.property(
    'platform_settings',
    core.serialization.lazy(() => agentPlatformSettingsRequestModel).optional(),
  ),
  workflow: core.serialization.lazy(() => agentWorkflowRequestModel).optional(),
  name: core.serialization.string().optional(),
  tags: core.serialization.list(core.serialization.string()).optional(),
});
export const bodyCreateAgentV1ConvaiAgentsCreatePostResponse =
  bodyCreateAgentV1ConvaiAgentsCreatePost;
export const bodyCreateAgentV1ConvaiAgentsCreatePostRequest =
  bodyCreateAgentV1ConvaiAgentsCreatePost;

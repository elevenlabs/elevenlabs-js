import * as core from '../../../../../../core';
import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../../../types/AgentWorkflowRequestModel';
import { BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost } from '../client/requests/BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost';

export type { BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost };
/**
 * zurg schema for the BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost = core.serialization.object({
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  ),
  platformSettings: core.serialization.property(
    'platform_settings',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  ),
  workflow: core.serialization.lazy(() => agentWorkflowRequestModel),
  name: core.serialization.string(),
  tags: core.serialization.list(core.serialization.string()).optional(),
});
export const bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse =
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost;
export const bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest =
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost;

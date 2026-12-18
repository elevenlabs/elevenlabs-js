import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateAgentV1ConvaiAgentsCreatePostRequest,
  bodyCreateAgentV1ConvaiAgentsCreatePostResponse,
} from '../../../../api/resources/agents/types/BodyCreateAgentV1ConvaiAgentsCreatePost';
import type { AgentPlatformSettingsRequestModel } from '../../../types/AgentPlatformSettingsRequestModel';
import type { AgentWorkflowRequestModel } from '../../../types/AgentWorkflowRequestModel';
import type { ConversationalConfig } from '../../../types/ConversationalConfig';

export const BodyCreateAgentV1ConvaiAgentsCreatePost: core.serialization.Schema<
  BodyCreateAgentV1ConvaiAgentsCreatePost.Raw,
  ElevenLabs.agents.BodyCreateAgentV1ConvaiAgentsCreatePost
> = bodyCreateAgentV1ConvaiAgentsCreatePostResponse as unknown as core.serialization.Schema<
  BodyCreateAgentV1ConvaiAgentsCreatePost.Raw,
  ElevenLabs.agents.BodyCreateAgentV1ConvaiAgentsCreatePost
>;

export declare namespace BodyCreateAgentV1ConvaiAgentsCreatePost {
  export interface Raw {
    conversation_config: ConversationalConfig.Raw;
    platform_settings?: AgentPlatformSettingsRequestModel.Raw | null;
    workflow?: AgentWorkflowRequestModel.Raw | null;
    name?: string | null;
    tags?: string[] | null;
  }
}

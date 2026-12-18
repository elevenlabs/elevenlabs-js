import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest,
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse,
} from '../../../../../../api/resources/agents/resources/drafts/types/BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost';
import type { AgentWorkflowRequestModel } from '../../../../../types/AgentWorkflowRequestModel';

export const BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost: core.serialization.Schema<
  BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost.Raw,
  ElevenLabs.agents.drafts.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost
> =
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse as unknown as core.serialization.Schema<
    BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost.Raw,
    ElevenLabs.agents.drafts.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost
  >;

export declare namespace BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost {
  export interface Raw {
    conversation_config: Record<string, unknown>;
    platform_settings: Record<string, unknown>;
    workflow: AgentWorkflowRequestModel.Raw;
    name: string;
    tags?: string[] | null;
  }
}

import { ConversationalConfig, conversationalConfig } from '../../../../types/ConversationalConfig';
import {
  AgentPlatformSettingsRequestModel,
  agentPlatformSettingsRequestModel,
} from '../../../../types/AgentPlatformSettingsRequestModel';
import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../../types/AgentWorkflowRequestModel';

export interface BodyCreateAgentV1ConvaiAgentsCreatePost {
  /** Deprecated: all agents are versioned. This parameter is ignored. */
  enableVersioning?: boolean;
  conversationConfig: ConversationalConfig;
  /** Platform settings for the agent are all settings that aren't related to the conversation orchestration and content. */
  platformSettings?: AgentPlatformSettingsRequestModel;
  workflow?: AgentWorkflowRequestModel;
  /** A name to make the agent easier to find */
  name?: string;
  /** Tags to help classify and filter the agent */
  tags?: string[];
}

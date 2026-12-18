import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../../../../types/AgentWorkflowRequestModel';

export interface BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost {
  /** The ID of the agent branch to use */
  branchId: string;
  /** Conversation config for the draft */
  conversationConfig: Record<string, unknown>;
  /** Platform settings for the draft */
  platformSettings: Record<string, unknown>;
  workflow: AgentWorkflowRequestModel;
  /** Name for the draft */
  name: string;
  /** Tags to help classify and filter the agent */
  tags?: string[];
}

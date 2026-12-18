import * as core from '../../core';
import {
  ConversationHistoryTranscriptCommonModelInput,
  conversationHistoryTranscriptCommonModelInput,
} from './ConversationHistoryTranscriptCommonModelInput';

export interface TestFromConversationMetadataInput {
  conversationId: string;
  agentId: string;
  branchId?: string;
  workflowNodeId?: string;
  originalAgentReply?: ConversationHistoryTranscriptCommonModelInput[];
}
/**
 * zurg schema for the TestFromConversationMetadataInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testFromConversationMetadataInput: core.serialization.Schema<
  any,
  TestFromConversationMetadataInput
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  workflowNodeId: core.serialization.property(
    'workflow_node_id',
    core.serialization.string().optional(),
  ),
  originalAgentReply: core.serialization.property(
    'original_agent_reply',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelInput))
      .optional(),
  ),
});
export const testFromConversationMetadataInputResponse = testFromConversationMetadataInput;
export const testFromConversationMetadataInputRequest = testFromConversationMetadataInput;

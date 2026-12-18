import * as core from '../../core';
import {
  ConversationHistoryTranscriptCommonModelOutput,
  conversationHistoryTranscriptCommonModelOutput,
} from './ConversationHistoryTranscriptCommonModelOutput';

export interface TestFromConversationMetadataOutput {
  conversationId: string;
  agentId: string;
  branchId?: string;
  workflowNodeId?: string;
  originalAgentReply?: ConversationHistoryTranscriptCommonModelOutput[];
}
/**
 * zurg schema for the TestFromConversationMetadataOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testFromConversationMetadataOutput: core.serialization.Schema<
  any,
  TestFromConversationMetadataOutput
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
      .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelOutput))
      .optional(),
  ),
});
export const testFromConversationMetadataOutputResponse = testFromConversationMetadataOutput;
export const testFromConversationMetadataOutputRequest = testFromConversationMetadataOutput;

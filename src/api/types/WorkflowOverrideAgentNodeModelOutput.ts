import * as core from '../../core';
import {
  WorkflowOverrideAgentNodeModelOutputType,
  workflowOverrideAgentNodeModelOutputType,
} from './WorkflowOverrideAgentNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import {
  ConversationalConfigApiModelWorkflowOverrideOutput,
  conversationalConfigApiModelWorkflowOverrideOutput,
} from './ConversationalConfigApiModelWorkflowOverrideOutput';
import { KnowledgeBaseLocator, knowledgeBaseLocator } from './KnowledgeBaseLocator';
import { EntryBehavior, entryBehavior } from './EntryBehavior';

export interface WorkflowOverrideAgentNodeModelOutput {
  type: 'override_agent';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  conversationConfig: ConversationalConfigApiModelWorkflowOverrideOutput;
  /** Specific goal for this subagent. It will be added to the system prompt and can be used to further refine the agent's behavior in this specific context. */
  additionalPrompt: string;
  /** Additional knowledge base documents that the subagent has access to. These will be used in addition to the main agent's documents. */
  additionalKnowledgeBase: KnowledgeBaseLocator[];
  /** IDs of additional tools that the subagent has access to. These will be used in addition to the main agent's tools. */
  additionalToolIds: string[];
  entryBehavior: EntryBehavior;
  /** Lets the caller interrupt the response this node gives on entry. Ignored unless entry_behavior is "generate_immediately". */
  allowInterruptionsOnEntry: boolean;
}
/**
 * zurg schema for the WorkflowOverrideAgentNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowOverrideAgentNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowOverrideAgentNodeModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.lazy(() => conversationalConfigApiModelWorkflowOverrideOutput),
  ),
  additionalPrompt: core.serialization.property('additional_prompt', core.serialization.string()),
  additionalKnowledgeBase: core.serialization.property(
    'additional_knowledge_base',
    core.serialization.list(core.serialization.lazy(() => knowledgeBaseLocator)),
  ),
  additionalToolIds: core.serialization.property(
    'additional_tool_ids',
    core.serialization.list(core.serialization.string()),
  ),
  entryBehavior: core.serialization.property(
    'entry_behavior',
    core.serialization.lazy(() => entryBehavior),
  ),
  allowInterruptionsOnEntry: core.serialization.property(
    'allow_interruptions_on_entry',
    core.serialization.boolean(),
  ),
}) as unknown as core.serialization.Schema<any, WorkflowOverrideAgentNodeModelOutput>;
export const workflowOverrideAgentNodeModelOutputResponse = workflowOverrideAgentNodeModelOutput;
export const workflowOverrideAgentNodeModelOutputRequest = workflowOverrideAgentNodeModelOutput;

import * as core from '../../core';
import { PositionInput, positionInput } from './PositionInput';
import {
  ConversationalConfigApiModelWorkflowOverrideInput,
  conversationalConfigApiModelWorkflowOverrideInput,
} from './ConversationalConfigApiModelWorkflowOverrideInput';
import { KnowledgeBaseLocator, knowledgeBaseLocator } from './KnowledgeBaseLocator';
import { EntryBehavior, entryBehavior } from './EntryBehavior';

export interface WorkflowOverrideAgentNodeModelInput {
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position?: PositionInput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder?: string[];
  conversationConfig?: ConversationalConfigApiModelWorkflowOverrideInput;
  /** Specific goal for this subagent. It will be added to the system prompt and can be used to further refine the agent's behavior in this specific context. */
  additionalPrompt?: string;
  /** Additional knowledge base documents that the subagent has access to. These will be used in addition to the main agent's documents. */
  additionalKnowledgeBase?: KnowledgeBaseLocator[];
  /** IDs of additional tools that the subagent has access to. These will be used in addition to the main agent's tools. */
  additionalToolIds?: string[];
  entryBehavior?: EntryBehavior;
  /** Lets the caller interrupt the response this node gives on entry. Ignored unless entry_behavior is "generate_immediately". */
  allowInterruptionsOnEntry?: boolean;
}
/**
 * zurg schema for the WorkflowOverrideAgentNodeModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowOverrideAgentNodeModelInput: core.serialization.Schema<
  any,
  WorkflowOverrideAgentNodeModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionInput).optional(),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.lazy(() => conversationalConfigApiModelWorkflowOverrideInput).optional(),
  ),
  additionalPrompt: core.serialization.property(
    'additional_prompt',
    core.serialization.string().optional(),
  ),
  additionalKnowledgeBase: core.serialization.property(
    'additional_knowledge_base',
    core.serialization.list(core.serialization.lazy(() => knowledgeBaseLocator)).optional(),
  ),
  additionalToolIds: core.serialization.property(
    'additional_tool_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  entryBehavior: core.serialization.property(
    'entry_behavior',
    core.serialization.lazy(() => entryBehavior).optional(),
  ),
  allowInterruptionsOnEntry: core.serialization.property(
    'allow_interruptions_on_entry',
    core.serialization.boolean().optional(),
  ),
});
export const workflowOverrideAgentNodeModelInputResponse = workflowOverrideAgentNodeModelInput;
export const workflowOverrideAgentNodeModelInputRequest = workflowOverrideAgentNodeModelInput;

import * as core from '../../core';
import {
  WorkflowSayNodeModelOutputType,
  workflowSayNodeModelOutputType,
} from './WorkflowSayNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import {
  ConversationalConfigApiModelWorkflowOverrideOutput,
  conversationalConfigApiModelWorkflowOverrideOutput,
} from './ConversationalConfigApiModelWorkflowOverrideOutput';
import { KnowledgeBaseLocator, knowledgeBaseLocator } from './KnowledgeBaseLocator';
import {
  WorkflowSayNodeModelOutputMessage,
  workflowSayNodeModelOutputMessage,
} from './WorkflowSayNodeModelOutputMessage';

export interface WorkflowSayNodeModelOutput {
  type: 'say';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  conversationConfig: ConversationalConfigApiModelWorkflowOverrideOutput;
  /** Accepted for consistency with subagent nodes but not used. Describe the message in `message.prompt`, or replace the system prompt with `conversation_config.agent.prompt.prompt`. */
  additionalPrompt: string;
  /** Knowledge base documents available to the LLM while this node generates its message, in addition to the agent's documents. */
  additionalKnowledgeBase: KnowledgeBaseLocator[];
  /** Accepted for consistency with subagent nodes but not used. A say node cannot call tools. */
  additionalToolIds: string[];
  /** Message spoken by this node. Use `literal` for exact text or `prompt` to have the LLM generate the message from a description. */
  message: WorkflowSayNodeModelOutputMessage;
  /** When true, the workflow only moves to the next node after the message has been fully spoken. */
  waitForSpeechCompletion: boolean;
  /** When true, the node speaks its message and then waits for the user to reply before evaluating outgoing edges, so edges can branch on the reply. If the user stays silent, the workflow advances after the turn timeout. */
  waitForUserResponse: boolean;
}
/**
 * zurg schema for the WorkflowSayNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowSayNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowSayNodeModelOutput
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
  message: core.serialization.lazy(() => workflowSayNodeModelOutputMessage),
  waitForSpeechCompletion: core.serialization.property(
    'wait_for_speech_completion',
    core.serialization.boolean(),
  ),
  waitForUserResponse: core.serialization.property(
    'wait_for_user_response',
    core.serialization.boolean(),
  ),
}) as unknown as core.serialization.Schema<any, WorkflowSayNodeModelOutput>;
export const workflowSayNodeModelOutputResponse = workflowSayNodeModelOutput;
export const workflowSayNodeModelOutputRequest = workflowSayNodeModelOutput;

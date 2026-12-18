import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowOverrideAgentNodeModelInputRequest,
  workflowOverrideAgentNodeModelInputResponse,
} from '../../api/types/WorkflowOverrideAgentNodeModelInput';
import type { ConversationalConfigApiModelWorkflowOverrideInput } from './ConversationalConfigApiModelWorkflowOverrideInput';
import type { EntryBehavior } from './EntryBehavior';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { PositionInput } from './PositionInput';

export const WorkflowOverrideAgentNodeModelInput: core.serialization.Schema<
  WorkflowOverrideAgentNodeModelInput.Raw,
  ElevenLabs.WorkflowOverrideAgentNodeModelInput
> = workflowOverrideAgentNodeModelInputResponse;

export declare namespace WorkflowOverrideAgentNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    conversation_config?: ConversationalConfigApiModelWorkflowOverrideInput.Raw | null;
    additional_prompt?: string | null;
    additional_knowledge_base?: KnowledgeBaseLocator.Raw[] | null;
    additional_tool_ids?: string[] | null;
    entry_behavior?: EntryBehavior.Raw | null;
    allow_interruptions_on_entry?: boolean | null;
  }
}

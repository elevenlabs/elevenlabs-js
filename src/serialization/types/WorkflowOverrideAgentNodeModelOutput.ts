import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowOverrideAgentNodeModelOutputRequest,
  workflowOverrideAgentNodeModelOutputResponse,
} from '../../api/types/WorkflowOverrideAgentNodeModelOutput';
import type { ConversationalConfigApiModelWorkflowOverrideOutput } from './ConversationalConfigApiModelWorkflowOverrideOutput';
import type { EntryBehavior } from './EntryBehavior';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowOverrideAgentNodeModelOutputType } from './WorkflowOverrideAgentNodeModelOutputType';

export const WorkflowOverrideAgentNodeModelOutput: core.serialization.Schema<
  WorkflowOverrideAgentNodeModelOutput.Raw,
  ElevenLabs.WorkflowOverrideAgentNodeModelOutput
> = workflowOverrideAgentNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowOverrideAgentNodeModelOutput.Raw,
  ElevenLabs.WorkflowOverrideAgentNodeModelOutput
>;

export declare namespace WorkflowOverrideAgentNodeModelOutput {
  export interface Raw {
    type: WorkflowOverrideAgentNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    conversation_config: ConversationalConfigApiModelWorkflowOverrideOutput.Raw;
    additional_prompt: string;
    additional_knowledge_base: KnowledgeBaseLocator.Raw[];
    additional_tool_ids: string[];
    entry_behavior: EntryBehavior.Raw;
    allow_interruptions_on_entry: boolean;
  }
}

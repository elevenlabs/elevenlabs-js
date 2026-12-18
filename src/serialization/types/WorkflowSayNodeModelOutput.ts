import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowSayNodeModelOutputRequest,
  workflowSayNodeModelOutputResponse,
} from '../../api/types/WorkflowSayNodeModelOutput';
import type { ConversationalConfigApiModelWorkflowOverrideOutput } from './ConversationalConfigApiModelWorkflowOverrideOutput';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowSayNodeModelOutputMessage } from './WorkflowSayNodeModelOutputMessage';
import type { WorkflowSayNodeModelOutputType } from './WorkflowSayNodeModelOutputType';

export const WorkflowSayNodeModelOutput: core.serialization.Schema<
  WorkflowSayNodeModelOutput.Raw,
  ElevenLabs.WorkflowSayNodeModelOutput
> = workflowSayNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowSayNodeModelOutput.Raw,
  ElevenLabs.WorkflowSayNodeModelOutput
>;

export declare namespace WorkflowSayNodeModelOutput {
  export interface Raw {
    type: WorkflowSayNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    conversation_config: ConversationalConfigApiModelWorkflowOverrideOutput.Raw;
    additional_prompt: string;
    additional_knowledge_base: KnowledgeBaseLocator.Raw[];
    additional_tool_ids: string[];
    message: WorkflowSayNodeModelOutputMessage.Raw;
    wait_for_speech_completion: boolean;
    wait_for_user_response: boolean;
  }
}

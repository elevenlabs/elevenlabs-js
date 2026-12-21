import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowSayNodeModelInputRequest,
  workflowSayNodeModelInputResponse,
} from '../../api/types/WorkflowSayNodeModelInput';
import type { ConversationalConfigApiModelWorkflowOverrideInput } from './ConversationalConfigApiModelWorkflowOverrideInput';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { PositionInput } from './PositionInput';
import type { WorkflowSayNodeModelInputMessage } from './WorkflowSayNodeModelInputMessage';

export const WorkflowSayNodeModelInput: core.serialization.Schema<
  WorkflowSayNodeModelInput.Raw,
  ElevenLabs.WorkflowSayNodeModelInput
> = workflowSayNodeModelInputResponse;

export declare namespace WorkflowSayNodeModelInput {
  export interface Raw {
    label: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    conversation_config?: ConversationalConfigApiModelWorkflowOverrideInput.Raw | null;
    additional_prompt?: string | null;
    additional_knowledge_base?: KnowledgeBaseLocator.Raw[] | null;
    additional_tool_ids?: string[] | null;
    message: WorkflowSayNodeModelInputMessage.Raw;
    wait_for_speech_completion?: boolean | null;
    wait_for_user_response?: boolean | null;
  }
}

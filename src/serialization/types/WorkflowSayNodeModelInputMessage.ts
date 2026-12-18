import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowSayNodeModelInputMessageRequest,
  workflowSayNodeModelInputMessageResponse,
} from '../../api/types/WorkflowSayNodeModelInputMessage';
import type { SayNodeLiteralMessageInput as _SayNodeLiteralMessageInput } from './SayNodeLiteralMessageInput';
import type { SayNodePromptMessageInput as _SayNodePromptMessageInput } from './SayNodePromptMessageInput';

export const WorkflowSayNodeModelInputMessage: core.serialization.Schema<
  WorkflowSayNodeModelInputMessage.Raw,
  ElevenLabs.WorkflowSayNodeModelInputMessage
> = workflowSayNodeModelInputMessageResponse;

export declare namespace WorkflowSayNodeModelInputMessage {
  export type Raw =
    | WorkflowSayNodeModelInputMessage.Literal
    | WorkflowSayNodeModelInputMessage.Prompt;

  export interface Literal extends _SayNodeLiteralMessageInput.Raw {
    type: 'literal';
  }
  export interface Prompt extends _SayNodePromptMessageInput.Raw {
    type: 'prompt';
  }
}

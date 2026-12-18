import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowSayNodeModelOutputMessageRequest,
  workflowSayNodeModelOutputMessageResponse,
} from '../../api/types/WorkflowSayNodeModelOutputMessage';
import type { SayNodeLiteralMessageOutput as _SayNodeLiteralMessageOutput } from './SayNodeLiteralMessageOutput';
import type { SayNodePromptMessageOutput as _SayNodePromptMessageOutput } from './SayNodePromptMessageOutput';

export const WorkflowSayNodeModelOutputMessage: core.serialization.Schema<
  WorkflowSayNodeModelOutputMessage.Raw,
  ElevenLabs.WorkflowSayNodeModelOutputMessage
> = workflowSayNodeModelOutputMessageResponse;

export declare namespace WorkflowSayNodeModelOutputMessage {
  export type Raw =
    | WorkflowSayNodeModelOutputMessage.Literal
    | WorkflowSayNodeModelOutputMessage.Prompt;

  export interface Literal extends _SayNodeLiteralMessageOutput.Raw {
    type: 'literal';
  }
  export interface Prompt extends _SayNodePromptMessageOutput.Raw {
    type: 'prompt';
  }
}

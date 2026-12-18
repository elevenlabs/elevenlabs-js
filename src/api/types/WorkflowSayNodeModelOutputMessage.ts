import * as core from '../../core';
import {
  SayNodeLiteralMessageOutput as _SayNodeLiteralMessageOutput,
  sayNodeLiteralMessageOutput,
} from './SayNodeLiteralMessageOutput';
import {
  SayNodePromptMessageOutput as _SayNodePromptMessageOutput,
  sayNodePromptMessageOutput,
} from './SayNodePromptMessageOutput';

/**
 * Message spoken by this node. Use `literal` for exact text or `prompt` to have the LLM generate the message from a description.
 */
export type WorkflowSayNodeModelOutputMessage =
  | WorkflowSayNodeModelOutputMessage.Literal
  | WorkflowSayNodeModelOutputMessage.Prompt;

export namespace WorkflowSayNodeModelOutputMessage {
  export interface Literal extends _SayNodeLiteralMessageOutput {
    type: 'literal';
  }
  export interface Prompt extends _SayNodePromptMessageOutput {
    type: 'prompt';
  }
}

export const workflowSayNodeModelOutputMessage: core.serialization.Schema<
  any,
  WorkflowSayNodeModelOutputMessage
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  literal: core.serialization.lazyObject(
    () => sayNodeLiteralMessageOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  prompt: core.serialization.lazyObject(
    () => sayNodePromptMessageOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const workflowSayNodeModelOutputMessageResponse = workflowSayNodeModelOutputMessage;
export const workflowSayNodeModelOutputMessageRequest = workflowSayNodeModelOutputMessage;

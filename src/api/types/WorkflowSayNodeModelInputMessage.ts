import * as core from '../../core';
import {
  SayNodeLiteralMessageInput as _SayNodeLiteralMessageInput,
  sayNodeLiteralMessageInput,
} from './SayNodeLiteralMessageInput';
import {
  SayNodePromptMessageInput as _SayNodePromptMessageInput,
  sayNodePromptMessageInput,
} from './SayNodePromptMessageInput';

/**
 * Message spoken by this node. Use `literal` for exact text or `prompt` to have the LLM generate the message from a description.
 */
export type WorkflowSayNodeModelInputMessage =
  | WorkflowSayNodeModelInputMessage.Literal
  | WorkflowSayNodeModelInputMessage.Prompt;

export namespace WorkflowSayNodeModelInputMessage {
  export interface Literal extends _SayNodeLiteralMessageInput {
    type: 'literal';
  }
  export interface Prompt extends _SayNodePromptMessageInput {
    type: 'prompt';
  }
}

export const workflowSayNodeModelInputMessage: core.serialization.Schema<
  any,
  WorkflowSayNodeModelInputMessage
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  literal: core.serialization.lazyObject(
    () => sayNodeLiteralMessageInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  prompt: core.serialization.lazyObject(
    () => sayNodePromptMessageInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const workflowSayNodeModelInputMessageResponse = workflowSayNodeModelInputMessage;
export const workflowSayNodeModelInputMessageRequest = workflowSayNodeModelInputMessage;

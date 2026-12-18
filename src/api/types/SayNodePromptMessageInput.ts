import * as core from '../../core';

export interface SayNodePromptMessageInput {
  /** Description of the message the LLM should generate. It is appended to the agent's system prompt while this node is active. */
  prompt: string;
}
/**
 * zurg schema for the SayNodePromptMessageInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sayNodePromptMessageInput: core.serialization.Schema<any, SayNodePromptMessageInput> =
  core.serialization.object({
    prompt: core.serialization.string(),
  });
export const sayNodePromptMessageInputResponse = sayNodePromptMessageInput;
export const sayNodePromptMessageInputRequest = sayNodePromptMessageInput;

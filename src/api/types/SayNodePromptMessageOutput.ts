import * as core from '../../core';
import {
  SayNodePromptMessageOutputType,
  sayNodePromptMessageOutputType,
} from './SayNodePromptMessageOutputType';

export interface SayNodePromptMessageOutput {
  type: 'prompt';
  /** Description of the message the LLM should generate. It is appended to the agent's system prompt while this node is active. */
  prompt: string;
}
/**
 * zurg schema for the SayNodePromptMessageOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sayNodePromptMessageOutput: core.serialization.Schema<
  any,
  SayNodePromptMessageOutput
> = core.serialization.object({
  prompt: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SayNodePromptMessageOutput>;
export const sayNodePromptMessageOutputResponse = sayNodePromptMessageOutput;
export const sayNodePromptMessageOutputRequest = sayNodePromptMessageOutput;

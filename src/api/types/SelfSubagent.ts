import * as core from '../../core';
import { SelfSubagentExecutionMode, selfSubagentExecutionMode } from './SelfSubagentExecutionMode';

/**
 * The agent itself, run on the same branch with none of the conversation.
 */
export interface SelfSubagent {
  /** Whether to wait for the reply, or keep going and get it later in the conversation. */
  executionMode?: SelfSubagentExecutionMode;
  /** How long the agent may run before it's stopped. */
  timeoutSecs?: number;
  /** When the agent should hand work to itself. Defaults to a built-in description. */
  description?: string;
}
/**
 * zurg schema for the SelfSubagent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const selfSubagent: core.serialization.Schema<any, SelfSubagent> = core.serialization.object(
  {
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => selfSubagentExecutionMode).optional(),
    ),
    timeoutSecs: core.serialization.property(
      'timeout_secs',
      core.serialization.number().optional(),
    ),
    description: core.serialization.string().optional(),
  },
);
export const selfSubagentResponse = selfSubagent;
export const selfSubagentRequest = selfSubagent;

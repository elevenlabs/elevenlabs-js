import * as core from '../../core';
import {
  SubAgentInputExecutionMode,
  subAgentInputExecutionMode,
} from './SubAgentInputExecutionMode';
import {
  ObjectJsonSchemaPropertyInput,
  objectJsonSchemaPropertyInput,
} from './ObjectJsonSchemaPropertyInput';

export interface SubAgentInput {
  /** Whether to wait for the reply, or keep going and get it later in the conversation. */
  executionMode?: SubAgentInputExecutionMode;
  /** How long the agent may run before it's stopped. */
  timeoutSecs?: number;
  /** The agent to run. Must be in the same workspace. */
  agentId: string;
  /** The branch to run. Defaults to the agent's live deployment. */
  branchId?: string;
  /** What the agent is for. Shown to the LLM when it picks an agent. */
  description: string;
  /** Values passed to the agent as dynamic variables. */
  parameters?: ObjectJsonSchemaPropertyInput;
}
/**
 * zurg schema for the SubAgentInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subAgentInput: core.serialization.Schema<any, SubAgentInput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => subAgentInputExecutionMode).optional(),
    ),
    timeoutSecs: core.serialization.property(
      'timeout_secs',
      core.serialization.number().optional(),
    ),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    description: core.serialization.string(),
    parameters: core.serialization.lazy(() => objectJsonSchemaPropertyInput).optional(),
  });
export const subAgentInputResponse = subAgentInput;
export const subAgentInputRequest = subAgentInput;

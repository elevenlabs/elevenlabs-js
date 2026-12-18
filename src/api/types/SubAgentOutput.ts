import * as core from '../../core';
import {
  SubAgentOutputExecutionMode,
  subAgentOutputExecutionMode,
} from './SubAgentOutputExecutionMode';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';

export interface SubAgentOutput {
  /** Whether to wait for the reply, or keep going and get it later in the conversation. */
  executionMode?: SubAgentOutputExecutionMode;
  /** How long the agent may run before it's stopped. */
  timeoutSecs?: number;
  /** The agent to run. Must be in the same workspace. */
  agentId: string;
  /** The branch to run. Defaults to the agent's live deployment. */
  branchId?: string;
  /** What the agent is for. Shown to the LLM when it picks an agent. */
  description: string;
  /** Values passed to the agent as dynamic variables. */
  parameters?: ObjectJsonSchemaPropertyOutput;
}
/**
 * zurg schema for the SubAgentOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subAgentOutput: core.serialization.Schema<any, SubAgentOutput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => subAgentOutputExecutionMode).optional(),
    ),
    timeoutSecs: core.serialization.property(
      'timeout_secs',
      core.serialization.number().optional(),
    ),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    description: core.serialization.string(),
    parameters: core.serialization.lazy(() => objectJsonSchemaPropertyOutput).optional(),
  });
export const subAgentOutputResponse = subAgentOutput;
export const subAgentOutputRequest = subAgentOutput;

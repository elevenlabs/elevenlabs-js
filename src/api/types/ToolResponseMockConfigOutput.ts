import * as core from '../../core';
import { UnitTestToolCallParameter, unitTestToolCallParameter } from './UnitTestToolCallParameter';

/**
 * For the escalate system tool in a simulation, `is_error` picks the outcome
(false: handed over, true: failed) and `mock_result` is ignored. An exact
condition on `escalation_rule` limits the mock to that rule.
 */
export interface ToolResponseMockConfigOutput {
  /** If the list is empty, the mock will always activate. */
  parameterConditions?: UnitTestToolCallParameter[];
  /** The return value the LLM sees when this mock is active. */
  mockResult: string;
  /** If true, the mock result is surfaced to the LLM as a tool error rather than a successful result. */
  isError?: boolean;
}
/**
 * zurg schema for the ToolResponseMockConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolResponseMockConfigOutput: core.serialization.Schema<
  any,
  ToolResponseMockConfigOutput
> = core.serialization.object({
  parameterConditions: core.serialization.property(
    'parameter_conditions',
    core.serialization.list(core.serialization.lazy(() => unitTestToolCallParameter)).optional(),
  ),
  mockResult: core.serialization.property('mock_result', core.serialization.string()),
  isError: core.serialization.property('is_error', core.serialization.boolean().optional()),
});
export const toolResponseMockConfigOutputResponse = toolResponseMockConfigOutput;
export const toolResponseMockConfigOutputRequest = toolResponseMockConfigOutput;

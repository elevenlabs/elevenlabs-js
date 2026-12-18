import * as core from '../../../../core';
import {
  SingleTestRunRequestModel,
  singleTestRunRequestModel,
} from '../../../types/SingleTestRunRequestModel';
import {
  AdhocAgentConfigOverrideForTestRequestModel,
  adhocAgentConfigOverrideForTestRequestModel,
} from '../../../types/AdhocAgentConfigOverrideForTestRequestModel';

export interface RunAgentTestsRequestModel {
  /** Optional name for the test invocation. */
  name?: string;
  /** List of tests to run on the agent */
  tests: SingleTestRunRequestModel[];
  /** Configuration overrides to use for testing. If not provided, the agent's default configuration will be used. */
  agentConfigOverride?: AdhocAgentConfigOverrideForTestRequestModel;
  /** ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch. */
  branchId?: string;
  /** Number of times to run each test. When greater than 1, results are grouped and summarized. */
  repeatCount?: number;
}
/**
 * zurg schema for the RunAgentTestsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const runAgentTestsRequestModel: core.serialization.Schema<any, RunAgentTestsRequestModel> =
  core.serialization.object({
    name: core.serialization.string().optional(),
    tests: core.serialization.list(core.serialization.lazy(() => singleTestRunRequestModel)),
    agentConfigOverride: core.serialization.property(
      'agent_config_override',
      core.serialization.lazy(() => adhocAgentConfigOverrideForTestRequestModel).optional(),
    ),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    repeatCount: core.serialization.property(
      'repeat_count',
      core.serialization.number().optional(),
    ),
  });
export const runAgentTestsRequestModelResponse = runAgentTestsRequestModel;
export const runAgentTestsRequestModelRequest = runAgentTestsRequestModel;

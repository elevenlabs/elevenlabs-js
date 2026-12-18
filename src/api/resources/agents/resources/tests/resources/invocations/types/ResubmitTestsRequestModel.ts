import * as core from '../../../../../../../../core';
import {
  AdhocAgentConfigOverrideForTestRequestModel,
  adhocAgentConfigOverrideForTestRequestModel,
} from '../../../../../../../types/AdhocAgentConfigOverrideForTestRequestModel';

export interface ResubmitTestsRequestModel {
  /** List of test run IDs to resubmit */
  testRunIds: string[];
  /** Configuration overrides to use for testing. If not provided, the agent's default configuration will be used. */
  agentConfigOverride?: AdhocAgentConfigOverrideForTestRequestModel;
  /** Agent ID to resubmit tests for */
  agentId: string;
  /** ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch. */
  branchId?: string;
}
/**
 * zurg schema for the ResubmitTestsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resubmitTestsRequestModel: core.serialization.Schema<any, ResubmitTestsRequestModel> =
  core.serialization.object({
    testRunIds: core.serialization.property(
      'test_run_ids',
      core.serialization.list(core.serialization.string()),
    ),
    agentConfigOverride: core.serialization.property(
      'agent_config_override',
      core.serialization.lazy(() => adhocAgentConfigOverrideForTestRequestModel).optional(),
    ),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  });
export const resubmitTestsRequestModelResponse = resubmitTestsRequestModel;
export const resubmitTestsRequestModelRequest = resubmitTestsRequestModel;

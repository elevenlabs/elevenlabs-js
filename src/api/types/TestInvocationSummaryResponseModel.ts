import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface TestInvocationSummaryResponseModel {
  /** The ID of the test invocation */
  id: string;
  /** The user-provided name of the test invocation, if one was set. */
  name?: string;
  /** The ID of the agent this test invocation belongs to */
  agentId?: string;
  /** The ID of the branch this test invocation was run on */
  branchId?: string;
  /** The ID of the agent version this test invocation ran against. For draft or config-override runs this is the version those uncommitted changes were applied on top of. None only for runs recorded before this field existed. */
  versionId?: string;
  /** Whether the run included uncommitted changes (a saved draft or an ad-hoc config override) layered on top of version_id. */
  ranAgainstDraft?: boolean;
  /** Whether the test runs in this invocation did not all execute against the same version, which happens when a subset of runs was resubmitted after the original run. When true, version_id describes the most recent resubmit rather than every run. */
  runsDivergedFromVersion?: boolean;
  /** Creation time of the test invocation in unix seconds */
  createdAtUnixSecs: number;
  /** Number of test runs in this invocation */
  testRunCount: number;
  /** Number of test runs that passed */
  passedCount: number;
  /** Number of test runs that failed */
  failedCount: number;
  /** Number of test runs that are pending */
  pendingCount: number;
  /** Number of test runs that were cancelled */
  cancelledCount: number;
  /** Display title of the test invocation: the user-provided name when set, otherwise the folder name, single test name, or test count. */
  title: string;
  /** The access information of the test invocation */
  accessInfo?: ResourceAccessInfo;
  /** Number of times each test was repeated in this invocation */
  repeatCount?: number;
  /** Whether this test invocation was cancelled */
  cancelled?: boolean;
  /** Total credits billed across test runs in this invocation. None when no run has cost data. */
  creditsUsed?: number;
  /** Total USD price across test runs in this invocation. None when no run has price data. */
  totalPrice?: number;
}
/**
 * zurg schema for the TestInvocationSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testInvocationSummaryResponseModel: core.serialization.Schema<
  any,
  TestInvocationSummaryResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
  agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
  ranAgainstDraft: core.serialization.property(
    'ran_against_draft',
    core.serialization.boolean().optional(),
  ),
  runsDivergedFromVersion: core.serialization.property(
    'runs_diverged_from_version',
    core.serialization.boolean().optional(),
  ),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  testRunCount: core.serialization.property('test_run_count', core.serialization.number()),
  passedCount: core.serialization.property('passed_count', core.serialization.number()),
  failedCount: core.serialization.property('failed_count', core.serialization.number()),
  pendingCount: core.serialization.property('pending_count', core.serialization.number()),
  cancelledCount: core.serialization.property('cancelled_count', core.serialization.number()),
  title: core.serialization.string(),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo).optional(),
  ),
  repeatCount: core.serialization.property('repeat_count', core.serialization.number().optional()),
  cancelled: core.serialization.boolean().optional(),
  creditsUsed: core.serialization.property('credits_used', core.serialization.number().optional()),
  totalPrice: core.serialization.property('total_price', core.serialization.number().optional()),
});
export const testInvocationSummaryResponseModelResponse = testInvocationSummaryResponseModel;
export const testInvocationSummaryResponseModelRequest = testInvocationSummaryResponseModel;

import * as core from '../../core';
import { BucketingStatus, bucketingStatus } from './BucketingStatus';
import { TestRunResultSummary, testRunResultSummary } from './TestRunResultSummary';
import { UnitTestRunResponseModel, unitTestRunResponseModel } from './UnitTestRunResponseModel';

export interface GetTestSuiteInvocationResponseModel {
  id: string;
  /** The user-provided name of the test invocation, if one was set. */
  name?: string;
  agentId?: string;
  branchId?: string;
  versionId?: string;
  ranAgainstDraft?: boolean;
  createdAt?: number;
  folderId?: string;
  repeatCount?: number;
  cancelled?: boolean;
  /** None when repeat_count==1 (no bucketing). Otherwise tracks bucketing lifecycle. */
  bucketingStatus?: BucketingStatus;
  resultGroups?: TestRunResultSummary[];
  testRuns: UnitTestRunResponseModel[];
}
/**
 * zurg schema for the GetTestSuiteInvocationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getTestSuiteInvocationResponseModel: core.serialization.Schema<
  any,
  GetTestSuiteInvocationResponseModel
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
  createdAt: core.serialization.property('created_at', core.serialization.number().optional()),
  folderId: core.serialization.property('folder_id', core.serialization.string().optional()),
  repeatCount: core.serialization.property('repeat_count', core.serialization.number().optional()),
  cancelled: core.serialization.boolean().optional(),
  bucketingStatus: core.serialization.property(
    'bucketing_status',
    core.serialization.lazy(() => bucketingStatus).optional(),
  ),
  resultGroups: core.serialization.property(
    'result_groups',
    core.serialization.list(core.serialization.lazy(() => testRunResultSummary)).optional(),
  ),
  testRuns: core.serialization.property(
    'test_runs',
    core.serialization.list(core.serialization.lazy(() => unitTestRunResponseModel)),
  ),
});
export const getTestSuiteInvocationResponseModelResponse = getTestSuiteInvocationResponseModel;
export const getTestSuiteInvocationResponseModelRequest = getTestSuiteInvocationResponseModel;

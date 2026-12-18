import * as core from '../../core';
import { TestRunResultBucket, testRunResultBucket } from './TestRunResultBucket';

export interface TestRunResultSummary {
  testId: string;
  testName: string;
  workflowNodeId?: string;
  buckets: TestRunResultBucket[];
}
/**
 * zurg schema for the TestRunResultSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testRunResultSummary: core.serialization.Schema<any, TestRunResultSummary> =
  core.serialization.object({
    testId: core.serialization.property('test_id', core.serialization.string()),
    testName: core.serialization.property('test_name', core.serialization.string()),
    workflowNodeId: core.serialization.property(
      'workflow_node_id',
      core.serialization.string().optional(),
    ),
    buckets: core.serialization.list(core.serialization.lazy(() => testRunResultBucket)),
  });
export const testRunResultSummaryResponse = testRunResultSummary;
export const testRunResultSummaryRequest = testRunResultSummary;

import * as core from '../../core';
import { TestRunStatus, testRunStatus } from './TestRunStatus';

export interface TestRunResultBucket {
  testRunIds: string[];
  /** Short one-line title for this bucket */
  title: string;
  /** Short summary of why the test runs in this bucket passed or failed */
  reason: string;
  status: TestRunStatus;
}
/**
 * zurg schema for the TestRunResultBucket model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testRunResultBucket: core.serialization.Schema<any, TestRunResultBucket> =
  core.serialization.object({
    testRunIds: core.serialization.property(
      'test_run_ids',
      core.serialization.list(core.serialization.string()),
    ),
    title: core.serialization.string(),
    reason: core.serialization.string(),
    status: core.serialization.lazy(() => testRunStatus),
  });
export const testRunResultBucketResponse = testRunResultBucket;
export const testRunResultBucketRequest = testRunResultBucket;

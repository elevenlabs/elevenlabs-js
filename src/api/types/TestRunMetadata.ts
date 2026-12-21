import * as core from '../../core';
import { TestRunMetadataTestType, testRunMetadataTestType } from './TestRunMetadataTestType';

export interface TestRunMetadata {
  workspaceId: string;
  testName: string;
  ranByUserEmail: string;
  testType?: TestRunMetadataTestType;
}
/**
 * zurg schema for the TestRunMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testRunMetadata: core.serialization.Schema<any, TestRunMetadata> =
  core.serialization.object({
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
    testName: core.serialization.property('test_name', core.serialization.string()),
    ranByUserEmail: core.serialization.property('ran_by_user_email', core.serialization.string()),
    testType: core.serialization.property(
      'test_type',
      core.serialization.lazy(() => testRunMetadataTestType).optional(),
    ),
  });
export const testRunMetadataResponse = testRunMetadata;
export const testRunMetadataRequest = testRunMetadata;

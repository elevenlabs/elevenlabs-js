import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testRunMetadataRequest, testRunMetadataResponse } from '../../api/types/TestRunMetadata';
import type { TestRunMetadataTestType } from './TestRunMetadataTestType';

export const TestRunMetadata: core.serialization.Schema<
  TestRunMetadata.Raw,
  ElevenLabs.TestRunMetadata
> = testRunMetadataResponse;

export declare namespace TestRunMetadata {
  export interface Raw {
    workspace_id: string;
    test_name: string;
    ran_by_user_email: string;
    test_type?: TestRunMetadataTestType.Raw | null;
  }
}

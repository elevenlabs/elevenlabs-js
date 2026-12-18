import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testRunResultBucketRequest,
  testRunResultBucketResponse,
} from '../../api/types/TestRunResultBucket';
import type { TestRunStatus } from './TestRunStatus';

export const TestRunResultBucket: core.serialization.Schema<
  TestRunResultBucket.Raw,
  ElevenLabs.TestRunResultBucket
> = testRunResultBucketResponse;

export declare namespace TestRunResultBucket {
  export interface Raw {
    test_run_ids: string[];
    title: string;
    reason: string;
    status: TestRunStatus.Raw;
  }
}

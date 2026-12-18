import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testRunResultSummaryRequest,
  testRunResultSummaryResponse,
} from '../../api/types/TestRunResultSummary';
import type { TestRunResultBucket } from './TestRunResultBucket';

export const TestRunResultSummary: core.serialization.Schema<
  TestRunResultSummary.Raw,
  ElevenLabs.TestRunResultSummary
> = testRunResultSummaryResponse;

export declare namespace TestRunResultSummary {
  export interface Raw {
    test_id: string;
    test_name: string;
    workflow_node_id?: string | null;
    buckets: TestRunResultBucket.Raw[];
  }
}

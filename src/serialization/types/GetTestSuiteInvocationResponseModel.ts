import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTestSuiteInvocationResponseModelRequest,
  getTestSuiteInvocationResponseModelResponse,
} from '../../api/types/GetTestSuiteInvocationResponseModel';
import type { BucketingStatus } from './BucketingStatus';
import type { TestRunResultSummary } from './TestRunResultSummary';
import type { UnitTestRunResponseModel } from './UnitTestRunResponseModel';

export const GetTestSuiteInvocationResponseModel: core.serialization.Schema<
  GetTestSuiteInvocationResponseModel.Raw,
  ElevenLabs.GetTestSuiteInvocationResponseModel
> = getTestSuiteInvocationResponseModelResponse;

export declare namespace GetTestSuiteInvocationResponseModel {
  export interface Raw {
    id: string;
    name?: string | null;
    agent_id?: string | null;
    branch_id?: string | null;
    version_id?: string | null;
    ran_against_draft?: boolean | null;
    created_at?: number | null;
    folder_id?: string | null;
    repeat_count?: number | null;
    cancelled?: boolean | null;
    bucketing_status?: BucketingStatus.Raw | null;
    result_groups?: TestRunResultSummary.Raw[] | null;
    test_runs: UnitTestRunResponseModel.Raw[];
  }
}

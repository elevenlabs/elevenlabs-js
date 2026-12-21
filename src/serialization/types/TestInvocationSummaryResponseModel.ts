import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testInvocationSummaryResponseModelRequest,
  testInvocationSummaryResponseModelResponse,
} from '../../api/types/TestInvocationSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const TestInvocationSummaryResponseModel: core.serialization.Schema<
  TestInvocationSummaryResponseModel.Raw,
  ElevenLabs.TestInvocationSummaryResponseModel
> = testInvocationSummaryResponseModelResponse;

export declare namespace TestInvocationSummaryResponseModel {
  export interface Raw {
    id: string;
    name?: string | null;
    agent_id?: string | null;
    branch_id?: string | null;
    version_id?: string | null;
    ran_against_draft?: boolean | null;
    runs_diverged_from_version?: boolean | null;
    created_at_unix_secs: number;
    test_run_count: number;
    passed_count: number;
    failed_count: number;
    pending_count: number;
    cancelled_count: number;
    title: string;
    access_info?: ResourceAccessInfo.Raw | null;
    repeat_count?: number | null;
    cancelled?: boolean | null;
    credits_used?: number | null;
    total_price?: number | null;
  }
}

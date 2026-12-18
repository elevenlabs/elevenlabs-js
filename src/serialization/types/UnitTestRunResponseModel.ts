import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestRunResponseModelRequest,
  unitTestRunResponseModelResponse,
} from '../../api/types/UnitTestRunResponseModel';
import type { ConversationChargingCommonModel } from './ConversationChargingCommonModel';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { TestConditionResultCommonModel } from './TestConditionResultCommonModel';
import type { TestRunMetadata } from './TestRunMetadata';
import type { TestRunStatus } from './TestRunStatus';
import type { TriggeredGuardrailCommonModel } from './TriggeredGuardrailCommonModel';
import type { UnitTestRunResponseModelTestInfo } from './UnitTestRunResponseModelTestInfo';

export const UnitTestRunResponseModel: core.serialization.Schema<
  UnitTestRunResponseModel.Raw,
  ElevenLabs.UnitTestRunResponseModel
> = unitTestRunResponseModelResponse;

export declare namespace UnitTestRunResponseModel {
  export interface Raw {
    test_run_id: string;
    test_info?: UnitTestRunResponseModelTestInfo.Raw | null;
    test_invocation_id: string;
    agent_id: string;
    branch_id?: string | null;
    version_id?: string | null;
    ran_against_draft?: boolean | null;
    workflow_node_id?: string | null;
    status: TestRunStatus.Raw;
    agent_responses?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    triggered_guardrails?: TriggeredGuardrailCommonModel.Raw[] | null;
    test_id: string;
    test_name?: string | null;
    condition_result?: TestConditionResultCommonModel.Raw | null;
    last_updated_at_unix?: number | null;
    metadata?: TestRunMetadata.Raw | null;
    root_folder_id?: string | null;
    root_folder_name?: string | null;
    environment?: string | null;
    credits_used?: number | null;
    charging?: ConversationChargingCommonModel.Raw | null;
  }
}

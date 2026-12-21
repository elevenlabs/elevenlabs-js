import * as core from '../../core';
import {
  UnitTestRunResponseModelTestInfo,
  unitTestRunResponseModelTestInfo,
} from './UnitTestRunResponseModelTestInfo';
import { TestRunStatus, testRunStatus } from './TestRunStatus';
import {
  ConversationHistoryTranscriptCommonModelOutput,
  conversationHistoryTranscriptCommonModelOutput,
} from './ConversationHistoryTranscriptCommonModelOutput';
import {
  TriggeredGuardrailCommonModel,
  triggeredGuardrailCommonModel,
} from './TriggeredGuardrailCommonModel';
import {
  TestConditionResultCommonModel,
  testConditionResultCommonModel,
} from './TestConditionResultCommonModel';
import { TestRunMetadata, testRunMetadata } from './TestRunMetadata';
import {
  ConversationChargingCommonModel,
  conversationChargingCommonModel,
} from './ConversationChargingCommonModel';

export interface UnitTestRunResponseModel {
  testRunId: string;
  testInfo?: UnitTestRunResponseModelTestInfo;
  testInvocationId: string;
  agentId: string;
  branchId?: string;
  versionId?: string;
  ranAgainstDraft?: boolean;
  workflowNodeId?: string;
  status: TestRunStatus;
  agentResponses?: ConversationHistoryTranscriptCommonModelOutput[];
  /** Guardrails observed during this run, including blocks before an agent response. */
  triggeredGuardrails?: TriggeredGuardrailCommonModel[];
  testId: string;
  testName?: string;
  conditionResult?: TestConditionResultCommonModel;
  lastUpdatedAtUnix?: number;
  metadata?: TestRunMetadata;
  rootFolderId?: string;
  rootFolderName?: string;
  environment?: string;
  /** Credits billed for this test run. None for runs created before cost tracking. */
  creditsUsed?: number;
  /** Finalized billing and provider-usage breakdown for this test run. */
  charging?: ConversationChargingCommonModel;
}
/**
 * zurg schema for the UnitTestRunResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestRunResponseModel: core.serialization.Schema<any, UnitTestRunResponseModel> =
  core.serialization.object({
    testRunId: core.serialization.property('test_run_id', core.serialization.string()),
    testInfo: core.serialization.property(
      'test_info',
      core.serialization.lazy(() => unitTestRunResponseModelTestInfo).optional(),
    ),
    testInvocationId: core.serialization.property(
      'test_invocation_id',
      core.serialization.string(),
    ),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
    ranAgainstDraft: core.serialization.property(
      'ran_against_draft',
      core.serialization.boolean().optional(),
    ),
    workflowNodeId: core.serialization.property(
      'workflow_node_id',
      core.serialization.string().optional(),
    ),
    status: core.serialization.lazy(() => testRunStatus),
    agentResponses: core.serialization.property(
      'agent_responses',
      core.serialization
        .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelOutput))
        .optional(),
    ),
    triggeredGuardrails: core.serialization.property(
      'triggered_guardrails',
      core.serialization
        .list(core.serialization.lazy(() => triggeredGuardrailCommonModel))
        .optional(),
    ),
    testId: core.serialization.property('test_id', core.serialization.string()),
    testName: core.serialization.property('test_name', core.serialization.string().optional()),
    conditionResult: core.serialization.property(
      'condition_result',
      core.serialization.lazy(() => testConditionResultCommonModel).optional(),
    ),
    lastUpdatedAtUnix: core.serialization.property(
      'last_updated_at_unix',
      core.serialization.number().optional(),
    ),
    metadata: core.serialization.lazy(() => testRunMetadata).optional(),
    rootFolderId: core.serialization.property(
      'root_folder_id',
      core.serialization.string().optional(),
    ),
    rootFolderName: core.serialization.property(
      'root_folder_name',
      core.serialization.string().optional(),
    ),
    environment: core.serialization.string().optional(),
    creditsUsed: core.serialization.property(
      'credits_used',
      core.serialization.number().optional(),
    ),
    charging: core.serialization.lazy(() => conversationChargingCommonModel).optional(),
  });
export const unitTestRunResponseModelResponse = unitTestRunResponseModel;
export const unitTestRunResponseModelRequest = unitTestRunResponseModel;

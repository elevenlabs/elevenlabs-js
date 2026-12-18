import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import {
  TestFromConversationMetadataOutput,
  testFromConversationMetadataOutput,
} from './TestFromConversationMetadataOutput';
import {
  ConversationHistoryTranscriptCommonModelOutput,
  conversationHistoryTranscriptCommonModelOutput,
} from './ConversationHistoryTranscriptCommonModelOutput';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from './ConversationInitiationSource';
import {
  UnitTestToolCallEvaluationModelOutput,
  unitTestToolCallEvaluationModelOutput,
} from './UnitTestToolCallEvaluationModelOutput';

export interface GetToolCallUnitTestResponseModel {
  /** The access information for the requesting user on this test. */
  accessInfo?: ResourceAccessInfo;
  /** Metadata of a conversation this test was created from (if applicable). */
  fromConversationMetadata?: TestFromConversationMetadataOutput;
  /** Dynamic variables to replace in the agent config during testing */
  dynamicVariables?: Record<string, unknown>;
  chatHistory?: ConversationHistoryTranscriptCommonModelOutput[];
  /** Simulate the test as if the conversation originated from this channel. */
  conversationInitiationSource?: ConversationInitiationSource;
  /** The environment to resolve environment-specific variable values against when running this test (URL, headers, auth connections). If not provided, defaults to 'production'. For simulation tests, simulation_environment takes precedence when set. */
  environment?: string;
  /** How to evaluate the agent's tool call (if any). If empty, the tool call is not evaluated. */
  toolCallParameters?: UnitTestToolCallEvaluationModelOutput;
  /** If set to True this test will pass if any tool call returned by the LLM matches the criteria. Otherwise it will fail if more than one tool is returned by the agent. */
  checkAnyToolMatches?: boolean;
  id: string;
  name: string;
}
/**
 * zurg schema for the GetToolCallUnitTestResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getToolCallUnitTestResponseModel: core.serialization.Schema<
  any,
  GetToolCallUnitTestResponseModel
> = core.serialization.object({
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo).optional(),
  ),
  fromConversationMetadata: core.serialization.property(
    'from_conversation_metadata',
    core.serialization.lazy(() => testFromConversationMetadataOutput).optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  chatHistory: core.serialization.property(
    'chat_history',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelOutput))
      .optional(),
  ),
  conversationInitiationSource: core.serialization.property(
    'conversation_initiation_source',
    core.serialization.lazy(() => conversationInitiationSource).optional(),
  ),
  environment: core.serialization.string().optional(),
  toolCallParameters: core.serialization.property(
    'tool_call_parameters',
    core.serialization.lazy(() => unitTestToolCallEvaluationModelOutput).optional(),
  ),
  checkAnyToolMatches: core.serialization.property(
    'check_any_tool_matches',
    core.serialization.boolean().optional(),
  ),
  id: core.serialization.string(),
  name: core.serialization.string(),
});
export const getToolCallUnitTestResponseModelResponse = getToolCallUnitTestResponseModel;
export const getToolCallUnitTestResponseModelRequest = getToolCallUnitTestResponseModel;

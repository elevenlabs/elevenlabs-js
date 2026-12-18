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
  AgentSuccessfulResponseExample,
  agentSuccessfulResponseExample,
} from './AgentSuccessfulResponseExample';
import {
  AgentFailureResponseExample,
  agentFailureResponseExample,
} from './AgentFailureResponseExample';

export interface GetResponseUnitTestResponseModel {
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
  /** A prompt that evaluates whether the agent's response is successful. Should return True or False. */
  successCondition?: string;
  /** Non-empty list of example responses that should be considered successful */
  successExamples?: AgentSuccessfulResponseExample[];
  /** Non-empty list of example responses that should be considered failures */
  failureExamples?: AgentFailureResponseExample[];
  id: string;
  name: string;
}
/**
 * zurg schema for the GetResponseUnitTestResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getResponseUnitTestResponseModel: core.serialization.Schema<
  any,
  GetResponseUnitTestResponseModel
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
  successCondition: core.serialization.property(
    'success_condition',
    core.serialization.string().optional(),
  ),
  successExamples: core.serialization.property(
    'success_examples',
    core.serialization
      .list(core.serialization.lazy(() => agentSuccessfulResponseExample))
      .optional(),
  ),
  failureExamples: core.serialization.property(
    'failure_examples',
    core.serialization.list(core.serialization.lazy(() => agentFailureResponseExample)).optional(),
  ),
  id: core.serialization.string(),
  name: core.serialization.string(),
});
export const getResponseUnitTestResponseModelResponse = getResponseUnitTestResponseModel;
export const getResponseUnitTestResponseModelRequest = getResponseUnitTestResponseModel;

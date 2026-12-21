import * as core from '../../core';
import {
  TestFromConversationMetadataInput,
  testFromConversationMetadataInput,
} from './TestFromConversationMetadataInput';
import {
  ConversationHistoryTranscriptCommonModelInput,
  conversationHistoryTranscriptCommonModelInput,
} from './ConversationHistoryTranscriptCommonModelInput';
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

export interface CreateResponseUnitTestRequest {
  /** Metadata of a conversation this test was created from (if applicable). */
  fromConversationMetadata?: TestFromConversationMetadataInput;
  /** Dynamic variables to replace in the agent config during testing */
  dynamicVariables?: Record<string, unknown>;
  chatHistory?: ConversationHistoryTranscriptCommonModelInput[];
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
  name: string;
  /** The ID of the parent folder. If not provided, the test will be created at the root level. */
  parentFolderId?: string;
}
/**
 * zurg schema for the CreateResponseUnitTestRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createResponseUnitTestRequest: core.serialization.Schema<
  any,
  CreateResponseUnitTestRequest
> = core.serialization.object({
  fromConversationMetadata: core.serialization.property(
    'from_conversation_metadata',
    core.serialization.lazy(() => testFromConversationMetadataInput).optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  chatHistory: core.serialization.property(
    'chat_history',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelInput))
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
  name: core.serialization.string(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const createResponseUnitTestRequestResponse = createResponseUnitTestRequest;
export const createResponseUnitTestRequestRequest = createResponseUnitTestRequest;

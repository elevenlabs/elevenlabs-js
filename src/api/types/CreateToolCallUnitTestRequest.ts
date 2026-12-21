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
  UnitTestToolCallEvaluationModelInput,
  unitTestToolCallEvaluationModelInput,
} from './UnitTestToolCallEvaluationModelInput';

export interface CreateToolCallUnitTestRequest {
  /** Metadata of a conversation this test was created from (if applicable). */
  fromConversationMetadata?: TestFromConversationMetadataInput;
  /** Dynamic variables to replace in the agent config during testing */
  dynamicVariables?: Record<string, unknown>;
  chatHistory?: ConversationHistoryTranscriptCommonModelInput[];
  /** Simulate the test as if the conversation originated from this channel. */
  conversationInitiationSource?: ConversationInitiationSource;
  /** The environment to resolve environment-specific variable values against when running this test (URL, headers, auth connections). If not provided, defaults to 'production'. For simulation tests, simulation_environment takes precedence when set. */
  environment?: string;
  /** How to evaluate the agent's tool call (if any). If empty, the tool call is not evaluated. */
  toolCallParameters?: UnitTestToolCallEvaluationModelInput;
  /** If set to True this test will pass if any tool call returned by the LLM matches the criteria. Otherwise it will fail if more than one tool is returned by the agent. */
  checkAnyToolMatches?: boolean;
  name: string;
  /** The ID of the parent folder. If not provided, the test will be created at the root level. */
  parentFolderId?: string;
}
/**
 * zurg schema for the CreateToolCallUnitTestRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createToolCallUnitTestRequest: core.serialization.Schema<
  any,
  CreateToolCallUnitTestRequest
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
  toolCallParameters: core.serialization.property(
    'tool_call_parameters',
    core.serialization.lazy(() => unitTestToolCallEvaluationModelInput).optional(),
  ),
  checkAnyToolMatches: core.serialization.property(
    'check_any_tool_matches',
    core.serialization.boolean().optional(),
  ),
  name: core.serialization.string(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const createToolCallUnitTestRequestResponse = createToolCallUnitTestRequest;
export const createToolCallUnitTestRequestRequest = createToolCallUnitTestRequest;

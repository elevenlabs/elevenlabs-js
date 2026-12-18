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
  SimulationToolMockBehaviorConfig,
  simulationToolMockBehaviorConfig,
} from './SimulationToolMockBehaviorConfig';
import { Llm, llm } from './Llm';
import {
  ToolResponseMockConfigInput,
  toolResponseMockConfigInput,
} from './ToolResponseMockConfigInput';

export interface CreateSimulationTestRequest {
  /** Metadata of a conversation this test was created from (if applicable). */
  fromConversationMetadata?: TestFromConversationMetadataInput;
  /** Dynamic variables to replace in the agent config during testing */
  dynamicVariables?: Record<string, unknown>;
  chatHistory?: ConversationHistoryTranscriptCommonModelInput[];
  /** Simulate the test as if the conversation originated from this channel. */
  conversationInitiationSource?: ConversationInitiationSource;
  /** The environment to resolve environment-specific variable values against when running this test (URL, headers, auth connections). If not provided, defaults to 'production'. For simulation tests, simulation_environment takes precedence when set. */
  environment?: string;
  /** Deprecated legacy single success criterion. Use success_conditions instead. At least one of success_condition or success_conditions is required. */
  successCondition?: string;
  /** List of prompts that evaluate whether the simulation was successful. If provided, all criteria are evaluated and merged into a final result. Capped at the maximum number of evaluation criteria. */
  successConditions?: string[];
  /** Description of the simulation scenario and user persona for simulation tests. */
  simulationScenario?: string;
  /** Maximum number of conversation turns for simulation tests. */
  simulationMaxTurns?: number;
  /** The environment to use when running this simulation test. If not provided, defaults to 'production'. */
  simulationEnvironment?: string;
  /** Simulation/preview-side config: tools are identified by IDs, resolved to names at runtime. */
  toolMockConfig?: SimulationToolMockBehaviorConfig;
  /** Test-specific response mocks, keyed by tool ID. Applied ahead of the tool's shared mocks and only within this test. Only take effect for tools that are mocked (see tool_mock_config). For the escalate tool ('__system_escalate'), a mock's is_error picks the outcome (false: the conversation is handed over and ends, true: the escalation fails and the rule's on_failure applies), its mock_result is ignored, and an escalation no mock matches fails. Mocking escalate requires conversation_initiation_source. */
  toolMockOverrides?: Record<string, ToolResponseMockConfigInput[]>;
  /** LLM model to use for evaluating simulation results. */
  evaluationModel?: Llm;
  /** LLM model for the simulated user. */
  simulatedUserModel?: Llm;
  name: string;
  /** The ID of the parent folder. If not provided, the test will be created at the root level. */
  parentFolderId?: string;
}
/**
 * zurg schema for the CreateSimulationTestRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createSimulationTestRequest: core.serialization.Schema<
  any,
  CreateSimulationTestRequest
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
  successConditions: core.serialization.property(
    'success_conditions',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  simulationScenario: core.serialization.property(
    'simulation_scenario',
    core.serialization.string().optional(),
  ),
  simulationMaxTurns: core.serialization.property(
    'simulation_max_turns',
    core.serialization.number().optional(),
  ),
  simulationEnvironment: core.serialization.property(
    'simulation_environment',
    core.serialization.string().optional(),
  ),
  toolMockConfig: core.serialization.property(
    'tool_mock_config',
    core.serialization.lazy(() => simulationToolMockBehaviorConfig).optional(),
  ),
  toolMockOverrides: core.serialization.property(
    'tool_mock_overrides',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.list(core.serialization.lazy(() => toolResponseMockConfigInput)),
      )
      .optional(),
  ),
  evaluationModel: core.serialization.property(
    'evaluation_model',
    core.serialization.lazy(() => llm).optional(),
  ),
  simulatedUserModel: core.serialization.property(
    'simulated_user_model',
    core.serialization.lazy(() => llm).optional(),
  ),
  name: core.serialization.string(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const createSimulationTestRequestResponse = createSimulationTestRequest;
export const createSimulationTestRequestRequest = createSimulationTestRequest;

import * as core from '../../core';
import { AgentConfig, agentConfig } from './AgentConfig';
import {
  ConversationHistoryTranscriptCommonModelInput,
  conversationHistoryTranscriptCommonModelInput,
} from './ConversationHistoryTranscriptCommonModelInput';
import { ToolMockConfig, toolMockConfig } from './ToolMockConfig';

/**
 * A specification that will be used to simulate a conversation between an agent and an AI user.
 */
export interface ConversationSimulationSpecification {
  simulatedUserConfig: AgentConfig;
  toolMockConfig?: Record<string, ToolMockConfig>;
  /** A partial conversation history to start the simulation from. If empty, simulation starts fresh. */
  partialConversationHistory?: ConversationHistoryTranscriptCommonModelInput[];
  dynamicVariables?: Record<string, unknown>;
}
/**
 * zurg schema for the ConversationSimulationSpecification model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationSimulationSpecification: core.serialization.Schema<
  any,
  ConversationSimulationSpecification
> = core.serialization.object({
  simulatedUserConfig: core.serialization.property(
    'simulated_user_config',
    core.serialization.lazy(() => agentConfig),
  ),
  toolMockConfig: core.serialization.property(
    'tool_mock_config',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => toolMockConfig),
      )
      .optional(),
  ),
  partialConversationHistory: core.serialization.property(
    'partial_conversation_history',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptCommonModelInput))
      .optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
});
export const conversationSimulationSpecificationResponse = conversationSimulationSpecification;
export const conversationSimulationSpecificationRequest = conversationSimulationSpecification;

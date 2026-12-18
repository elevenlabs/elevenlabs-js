import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationSimulationSpecificationRequest,
  conversationSimulationSpecificationResponse,
} from '../../api/types/ConversationSimulationSpecification';
import type { AgentConfig } from './AgentConfig';
import type { ConversationHistoryTranscriptCommonModelInput } from './ConversationHistoryTranscriptCommonModelInput';
import type { ToolMockConfig } from './ToolMockConfig';

export const ConversationSimulationSpecification: core.serialization.Schema<
  ConversationSimulationSpecification.Raw,
  ElevenLabs.ConversationSimulationSpecification
> = conversationSimulationSpecificationResponse;

export declare namespace ConversationSimulationSpecification {
  export interface Raw {
    simulated_user_config: AgentConfig.Raw;
    tool_mock_config?: Record<string, ToolMockConfig.Raw> | null;
    partial_conversation_history?: ConversationHistoryTranscriptCommonModelInput.Raw[] | null;
    dynamic_variables?: Record<string, unknown> | null;
  }
}

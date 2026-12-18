import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  simulationTestModelRequest,
  simulationTestModelResponse,
} from '../../api/types/SimulationTestModel';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { Llm } from './Llm';
import type { SimulationToolMockBehaviorConfig } from './SimulationToolMockBehaviorConfig';
import type { TestFromConversationMetadataOutput } from './TestFromConversationMetadataOutput';
import type { ToolResponseMockConfigOutput } from './ToolResponseMockConfigOutput';

export const SimulationTestModel: core.serialization.Schema<
  SimulationTestModel.Raw,
  ElevenLabs.SimulationTestModel
> = simulationTestModelResponse;

export declare namespace SimulationTestModel {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataOutput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    success_condition?: string | null;
    success_conditions?: string[] | null;
    simulation_scenario?: string | null;
    simulation_max_turns?: number | null;
    simulation_environment?: string | null;
    tool_mock_config?: SimulationToolMockBehaviorConfig.Raw | null;
    tool_mock_overrides?: Record<string, ToolResponseMockConfigOutput.Raw[]> | null;
    evaluation_model?: Llm.Raw | null;
    simulated_user_model?: Llm.Raw | null;
  }
}

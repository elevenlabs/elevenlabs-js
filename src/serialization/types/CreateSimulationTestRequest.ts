import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createSimulationTestRequestRequest,
  createSimulationTestRequestResponse,
} from '../../api/types/CreateSimulationTestRequest';
import type { ConversationHistoryTranscriptCommonModelInput } from './ConversationHistoryTranscriptCommonModelInput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { Llm } from './Llm';
import type { SimulationToolMockBehaviorConfig } from './SimulationToolMockBehaviorConfig';
import type { TestFromConversationMetadataInput } from './TestFromConversationMetadataInput';
import type { ToolResponseMockConfigInput } from './ToolResponseMockConfigInput';

export const CreateSimulationTestRequest: core.serialization.Schema<
  CreateSimulationTestRequest.Raw,
  ElevenLabs.CreateSimulationTestRequest
> = createSimulationTestRequestResponse;

export declare namespace CreateSimulationTestRequest {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataInput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelInput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    success_condition?: string | null;
    success_conditions?: string[] | null;
    simulation_scenario?: string | null;
    simulation_max_turns?: number | null;
    simulation_environment?: string | null;
    tool_mock_config?: SimulationToolMockBehaviorConfig.Raw | null;
    tool_mock_overrides?: Record<string, ToolResponseMockConfigInput.Raw[]> | null;
    evaluation_model?: Llm.Raw | null;
    simulated_user_model?: Llm.Raw | null;
    name: string;
    parent_folder_id?: string | null;
  }
}

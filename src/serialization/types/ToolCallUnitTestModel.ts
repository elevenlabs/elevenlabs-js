import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolCallUnitTestModelRequest,
  toolCallUnitTestModelResponse,
} from '../../api/types/ToolCallUnitTestModel';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { TestFromConversationMetadataOutput } from './TestFromConversationMetadataOutput';
import type { UnitTestToolCallEvaluationModelOutput } from './UnitTestToolCallEvaluationModelOutput';

export const ToolCallUnitTestModel: core.serialization.Schema<
  ToolCallUnitTestModel.Raw,
  ElevenLabs.ToolCallUnitTestModel
> = toolCallUnitTestModelResponse;

export declare namespace ToolCallUnitTestModel {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataOutput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    tool_call_parameters?: UnitTestToolCallEvaluationModelOutput.Raw | null;
    check_any_tool_matches?: boolean | null;
  }
}

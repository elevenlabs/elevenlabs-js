import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getToolCallUnitTestResponseModelRequest,
  getToolCallUnitTestResponseModelResponse,
} from '../../api/types/GetToolCallUnitTestResponseModel';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { ResourceAccessInfo } from './ResourceAccessInfo';
import type { TestFromConversationMetadataOutput } from './TestFromConversationMetadataOutput';
import type { UnitTestToolCallEvaluationModelOutput } from './UnitTestToolCallEvaluationModelOutput';

export const GetToolCallUnitTestResponseModel: core.serialization.Schema<
  GetToolCallUnitTestResponseModel.Raw,
  ElevenLabs.GetToolCallUnitTestResponseModel
> = getToolCallUnitTestResponseModelResponse;

export declare namespace GetToolCallUnitTestResponseModel {
  export interface Raw {
    access_info?: ResourceAccessInfo.Raw | null;
    from_conversation_metadata?: TestFromConversationMetadataOutput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    tool_call_parameters?: UnitTestToolCallEvaluationModelOutput.Raw | null;
    check_any_tool_matches?: boolean | null;
    id: string;
    name: string;
  }
}

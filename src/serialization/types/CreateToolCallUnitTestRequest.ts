import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createToolCallUnitTestRequestRequest,
  createToolCallUnitTestRequestResponse,
} from '../../api/types/CreateToolCallUnitTestRequest';
import type { ConversationHistoryTranscriptCommonModelInput } from './ConversationHistoryTranscriptCommonModelInput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { TestFromConversationMetadataInput } from './TestFromConversationMetadataInput';
import type { UnitTestToolCallEvaluationModelInput } from './UnitTestToolCallEvaluationModelInput';

export const CreateToolCallUnitTestRequest: core.serialization.Schema<
  CreateToolCallUnitTestRequest.Raw,
  ElevenLabs.CreateToolCallUnitTestRequest
> = createToolCallUnitTestRequestResponse;

export declare namespace CreateToolCallUnitTestRequest {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataInput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelInput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    tool_call_parameters?: UnitTestToolCallEvaluationModelInput.Raw | null;
    check_any_tool_matches?: boolean | null;
    name: string;
    parent_folder_id?: string | null;
  }
}

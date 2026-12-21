import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateResponseUnitTestRequestRequest,
  updateResponseUnitTestRequestResponse,
} from '../../api/types/UpdateResponseUnitTestRequest';
import type { AgentFailureResponseExample } from './AgentFailureResponseExample';
import type { AgentSuccessfulResponseExample } from './AgentSuccessfulResponseExample';
import type { ConversationHistoryTranscriptCommonModelInput } from './ConversationHistoryTranscriptCommonModelInput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { TestFromConversationMetadataInput } from './TestFromConversationMetadataInput';

export const UpdateResponseUnitTestRequest: core.serialization.Schema<
  UpdateResponseUnitTestRequest.Raw,
  ElevenLabs.UpdateResponseUnitTestRequest
> = updateResponseUnitTestRequestResponse;

export declare namespace UpdateResponseUnitTestRequest {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataInput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelInput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    success_condition?: string | null;
    success_examples?: AgentSuccessfulResponseExample.Raw[] | null;
    failure_examples?: AgentFailureResponseExample.Raw[] | null;
    name: string;
    parent_folder_id?: string | null;
  }
}

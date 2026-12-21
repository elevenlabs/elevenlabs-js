import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getResponseUnitTestResponseModelRequest,
  getResponseUnitTestResponseModelResponse,
} from '../../api/types/GetResponseUnitTestResponseModel';
import type { AgentFailureResponseExample } from './AgentFailureResponseExample';
import type { AgentSuccessfulResponseExample } from './AgentSuccessfulResponseExample';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { ResourceAccessInfo } from './ResourceAccessInfo';
import type { TestFromConversationMetadataOutput } from './TestFromConversationMetadataOutput';

export const GetResponseUnitTestResponseModel: core.serialization.Schema<
  GetResponseUnitTestResponseModel.Raw,
  ElevenLabs.GetResponseUnitTestResponseModel
> = getResponseUnitTestResponseModelResponse;

export declare namespace GetResponseUnitTestResponseModel {
  export interface Raw {
    access_info?: ResourceAccessInfo.Raw | null;
    from_conversation_metadata?: TestFromConversationMetadataOutput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    success_condition?: string | null;
    success_examples?: AgentSuccessfulResponseExample.Raw[] | null;
    failure_examples?: AgentFailureResponseExample.Raw[] | null;
    id: string;
    name: string;
  }
}

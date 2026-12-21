import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  responseUnitTestModelRequest,
  responseUnitTestModelResponse,
} from '../../api/types/ResponseUnitTestModel';
import type { AgentFailureResponseExample } from './AgentFailureResponseExample';
import type { AgentSuccessfulResponseExample } from './AgentSuccessfulResponseExample';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { TestFromConversationMetadataOutput } from './TestFromConversationMetadataOutput';

export const ResponseUnitTestModel: core.serialization.Schema<
  ResponseUnitTestModel.Raw,
  ElevenLabs.ResponseUnitTestModel
> = responseUnitTestModelResponse;

export declare namespace ResponseUnitTestModel {
  export interface Raw {
    from_conversation_metadata?: TestFromConversationMetadataOutput.Raw | null;
    dynamic_variables?: Record<string, unknown> | null;
    chat_history?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    environment?: string | null;
    success_condition?: string | null;
    success_examples?: AgentSuccessfulResponseExample.Raw[] | null;
    failure_examples?: AgentFailureResponseExample.Raw[] | null;
  }
}

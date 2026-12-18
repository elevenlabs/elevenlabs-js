import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallIntegrationFunctionDetailsRequest,
  conversationHistoryTranscriptToolCallIntegrationFunctionDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallIntegrationFunctionDetails';

export const ConversationHistoryTranscriptToolCallIntegrationFunctionDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallIntegrationFunctionDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallIntegrationFunctionDetails
> = conversationHistoryTranscriptToolCallIntegrationFunctionDetailsResponse;

export declare namespace ConversationHistoryTranscriptToolCallIntegrationFunctionDetails {
  export interface Raw {
    resolved_parameters: Record<string, string>;
  }
}

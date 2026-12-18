import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallClientDetailsRequest,
  conversationHistoryTranscriptToolCallClientDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallClientDetails';

export const ConversationHistoryTranscriptToolCallClientDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallClientDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallClientDetails
> = conversationHistoryTranscriptToolCallClientDetailsResponse;

export declare namespace ConversationHistoryTranscriptToolCallClientDetails {
  export interface Raw {
    parameters: string;
  }
}

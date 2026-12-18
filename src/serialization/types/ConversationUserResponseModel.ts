import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationUserResponseModelRequest,
  conversationUserResponseModelResponse,
} from '../../api/types/ConversationUserResponseModel';
import type { FrustratedConversationRef } from './FrustratedConversationRef';
import type { SentimentAggregate } from './SentimentAggregate';

export const ConversationUserResponseModel: core.serialization.Schema<
  ConversationUserResponseModel.Raw,
  ElevenLabs.ConversationUserResponseModel
> = conversationUserResponseModelResponse;

export declare namespace ConversationUserResponseModel {
  export interface Raw {
    user_id: string;
    last_contact_unix_secs: number;
    first_contact_unix_secs: number;
    conversation_count: number;
    last_contact_agent_id?: string | null;
    last_contact_conversation_id: string;
    last_contact_agent_name?: string | null;
    sentiment: SentimentAggregate.Raw;
    most_frustrated_conversations?: FrustratedConversationRef.Raw[] | null;
  }
}

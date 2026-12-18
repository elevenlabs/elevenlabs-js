import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationTokenResponseModelRequest,
  conversationTokenResponseModelResponse,
} from '../../api/types/ConversationTokenResponseModel';
import type { ConversationTokenPurpose } from './ConversationTokenPurpose';

export const ConversationTokenResponseModel: core.serialization.Schema<
  ConversationTokenResponseModel.Raw,
  ElevenLabs.ConversationTokenResponseModel
> = conversationTokenResponseModelResponse;

export declare namespace ConversationTokenResponseModel {
  export interface Raw {
    agent_id: string;
    conversation_token: string;
    expiration_time_unix_secs?: number | null;
    conversation_id?: string | null;
    purpose: ConversationTokenPurpose.Raw;
    token_requester_user_id?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationTagResponseModelRequest,
  conversationTagResponseModelResponse,
} from '../../api/types/ConversationTagResponseModel';

export const ConversationTagResponseModel: core.serialization.Schema<
  ConversationTagResponseModel.Raw,
  ElevenLabs.ConversationTagResponseModel
> = conversationTagResponseModelResponse;

export declare namespace ConversationTagResponseModel {
  export interface Raw {
    tag_id: string;
    workspace_id: string;
    owner_user_id: string;
    title: string;
    description: string | null;
    created_at_unix_secs: number;
  }
}

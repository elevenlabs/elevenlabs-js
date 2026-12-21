import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationGroupsResponseModelRequest,
  conversationGroupsResponseModelResponse,
} from '../../api/types/ConversationGroupsResponseModel';
import type { ConversationGroupResponseModel } from './ConversationGroupResponseModel';

export const ConversationGroupsResponseModel: core.serialization.Schema<
  ConversationGroupsResponseModel.Raw,
  ElevenLabs.ConversationGroupsResponseModel
> = conversationGroupsResponseModelResponse;

export declare namespace ConversationGroupsResponseModel {
  export interface Raw {
    conversation_groups: ConversationGroupResponseModel.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}

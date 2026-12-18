import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationTagsPageResponseModelRequest,
  getConversationTagsPageResponseModelResponse,
} from '../../api/types/GetConversationTagsPageResponseModel';
import type { ConversationTagResponseModel } from './ConversationTagResponseModel';

export const GetConversationTagsPageResponseModel: core.serialization.Schema<
  GetConversationTagsPageResponseModel.Raw,
  ElevenLabs.GetConversationTagsPageResponseModel
> = getConversationTagsPageResponseModelResponse;

export declare namespace GetConversationTagsPageResponseModel {
  export interface Raw {
    conversation_tags: ConversationTagResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}

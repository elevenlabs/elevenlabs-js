import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationsPageResponseModelRequest,
  getConversationsPageResponseModelResponse,
} from '../../api/types/GetConversationsPageResponseModel';
import type { ConversationSummaryResponseModel } from './ConversationSummaryResponseModel';

export const GetConversationsPageResponseModel: core.serialization.Schema<
  GetConversationsPageResponseModel.Raw,
  ElevenLabs.GetConversationsPageResponseModel
> = getConversationsPageResponseModelResponse;

export declare namespace GetConversationsPageResponseModel {
  export interface Raw {
    conversations: ConversationSummaryResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}

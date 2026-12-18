import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationUsersPageResponseModelRequest,
  getConversationUsersPageResponseModelResponse,
} from '../../api/types/GetConversationUsersPageResponseModel';
import type { ConversationUserResponseModel } from './ConversationUserResponseModel';

export const GetConversationUsersPageResponseModel: core.serialization.Schema<
  GetConversationUsersPageResponseModel.Raw,
  ElevenLabs.GetConversationUsersPageResponseModel
> = getConversationUsersPageResponseModelResponse;

export declare namespace GetConversationUsersPageResponseModel {
  export interface Raw {
    users: ConversationUserResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}

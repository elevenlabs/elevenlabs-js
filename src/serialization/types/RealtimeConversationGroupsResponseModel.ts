import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  realtimeConversationGroupsResponseModelRequest,
  realtimeConversationGroupsResponseModelResponse,
} from '../../api/types/RealtimeConversationGroupsResponseModel';
import type { RealtimeConversationGroupResponseModel } from './RealtimeConversationGroupResponseModel';

export const RealtimeConversationGroupsResponseModel: core.serialization.Schema<
  RealtimeConversationGroupsResponseModel.Raw,
  ElevenLabs.RealtimeConversationGroupsResponseModel
> = realtimeConversationGroupsResponseModelResponse;

export declare namespace RealtimeConversationGroupsResponseModel {
  export interface Raw {
    conversation_groups: RealtimeConversationGroupResponseModel.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}

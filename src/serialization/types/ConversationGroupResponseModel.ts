import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationGroupResponseModelRequest,
  conversationGroupResponseModelResponse,
} from '../../api/types/ConversationGroupResponseModel';
import type { ConversationGroupSharingSummary } from './ConversationGroupSharingSummary';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const ConversationGroupResponseModel: core.serialization.Schema<
  ConversationGroupResponseModel.Raw,
  ElevenLabs.ConversationGroupResponseModel
> = conversationGroupResponseModelResponse;

export declare namespace ConversationGroupResponseModel {
  export interface Raw {
    id: string;
    title: string;
    description: string | null;
    access_info: ResourceAccessInfo.Raw;
    sharing: ConversationGroupSharingSummary.Raw;
    created_at_unix_secs: number;
  }
}

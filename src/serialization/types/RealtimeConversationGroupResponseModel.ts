import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  realtimeConversationGroupResponseModelRequest,
  realtimeConversationGroupResponseModelResponse,
} from '../../api/types/RealtimeConversationGroupResponseModel';
import type { RealtimeConversationGroupSharingSummary } from './RealtimeConversationGroupSharingSummary';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const RealtimeConversationGroupResponseModel: core.serialization.Schema<
  RealtimeConversationGroupResponseModel.Raw,
  ElevenLabs.RealtimeConversationGroupResponseModel
> = realtimeConversationGroupResponseModelResponse;

export declare namespace RealtimeConversationGroupResponseModel {
  export interface Raw {
    id: string;
    title: string;
    description: string | null;
    access_info: ResourceAccessInfo.Raw;
    sharing: RealtimeConversationGroupSharingSummary.Raw;
    created_at_unix_secs: number;
  }
}

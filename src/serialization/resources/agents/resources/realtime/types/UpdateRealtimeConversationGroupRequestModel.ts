import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateRealtimeConversationGroupRequestModelRequest,
  updateRealtimeConversationGroupRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/realtime/types/UpdateRealtimeConversationGroupRequestModel';

export const UpdateRealtimeConversationGroupRequestModel: core.serialization.Schema<
  UpdateRealtimeConversationGroupRequestModel.Raw,
  ElevenLabs.agents.realtime.UpdateRealtimeConversationGroupRequestModel
> = updateRealtimeConversationGroupRequestModelResponse;

export declare namespace UpdateRealtimeConversationGroupRequestModel {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}

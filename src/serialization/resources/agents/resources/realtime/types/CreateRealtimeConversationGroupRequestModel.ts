import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createRealtimeConversationGroupRequestModelRequest,
  createRealtimeConversationGroupRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/realtime/types/CreateRealtimeConversationGroupRequestModel';

export const CreateRealtimeConversationGroupRequestModel: core.serialization.Schema<
  CreateRealtimeConversationGroupRequestModel.Raw,
  ElevenLabs.agents.realtime.CreateRealtimeConversationGroupRequestModel
> = createRealtimeConversationGroupRequestModelResponse;

export declare namespace CreateRealtimeConversationGroupRequestModel {
  export interface Raw {
    title: string;
    description?: string | null;
  }
}

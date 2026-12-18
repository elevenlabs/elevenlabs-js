import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  setConversationGroupRequestModelRequest,
  setConversationGroupRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/realtime/types/SetConversationGroupRequestModel';

export const SetConversationGroupRequestModel: core.serialization.Schema<
  SetConversationGroupRequestModel.Raw,
  ElevenLabs.agents.realtime.SetConversationGroupRequestModel
> = setConversationGroupRequestModelResponse;

export declare namespace SetConversationGroupRequestModel {
  export interface Raw {
    conversation_group_id: string;
  }
}

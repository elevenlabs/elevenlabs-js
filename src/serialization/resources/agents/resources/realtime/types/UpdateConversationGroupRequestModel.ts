import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateConversationGroupRequestModelRequest,
  updateConversationGroupRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/realtime/types/UpdateConversationGroupRequestModel';

export const UpdateConversationGroupRequestModel: core.serialization.Schema<
  UpdateConversationGroupRequestModel.Raw,
  ElevenLabs.agents.realtime.UpdateConversationGroupRequestModel
> = updateConversationGroupRequestModelResponse;

export declare namespace UpdateConversationGroupRequestModel {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}

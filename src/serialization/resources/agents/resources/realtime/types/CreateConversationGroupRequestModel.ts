import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createConversationGroupRequestModelRequest,
  createConversationGroupRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/realtime/types/CreateConversationGroupRequestModel';

export const CreateConversationGroupRequestModel: core.serialization.Schema<
  CreateConversationGroupRequestModel.Raw,
  ElevenLabs.agents.realtime.CreateConversationGroupRequestModel
> = createConversationGroupRequestModelResponse;

export declare namespace CreateConversationGroupRequestModel {
  export interface Raw {
    title: string;
    description?: string | null;
  }
}

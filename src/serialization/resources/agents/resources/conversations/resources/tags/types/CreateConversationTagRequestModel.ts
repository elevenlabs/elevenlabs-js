import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  createConversationTagRequestModelRequest,
  createConversationTagRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/tags/types/CreateConversationTagRequestModel';

export const CreateConversationTagRequestModel: core.serialization.Schema<
  CreateConversationTagRequestModel.Raw,
  ElevenLabs.agents.conversations.tags.CreateConversationTagRequestModel
> = createConversationTagRequestModelResponse;

export declare namespace CreateConversationTagRequestModel {
  export interface Raw {
    title: string;
    description?: string | null;
  }
}

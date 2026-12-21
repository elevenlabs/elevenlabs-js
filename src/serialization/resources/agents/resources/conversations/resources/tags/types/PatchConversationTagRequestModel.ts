import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  patchConversationTagRequestModelRequest,
  patchConversationTagRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/tags/types/PatchConversationTagRequestModel';

export const PatchConversationTagRequestModel: core.serialization.Schema<
  PatchConversationTagRequestModel.Raw,
  ElevenLabs.agents.conversations.tags.PatchConversationTagRequestModel
> = patchConversationTagRequestModelResponse;

export declare namespace PatchConversationTagRequestModel {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}

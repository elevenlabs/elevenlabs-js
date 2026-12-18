import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  assignConversationTagsRequestModelRequest,
  assignConversationTagsRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/tags/types/AssignConversationTagsRequestModel';

export const AssignConversationTagsRequestModel: core.serialization.Schema<
  AssignConversationTagsRequestModel.Raw,
  ElevenLabs.agents.conversations.tags.AssignConversationTagsRequestModel
> = assignConversationTagsRequestModelResponse;

export declare namespace AssignConversationTagsRequestModel {
  export interface Raw {
    tag_ids: string[];
  }
}

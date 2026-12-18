import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest,
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPostResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/files/types/BodyUploadFileV1ConvaiConversationsConversationIdFilesPost';

export const BodyUploadFileV1ConvaiConversationsConversationIdFilesPost: core.serialization.Schema<
  BodyUploadFileV1ConvaiConversationsConversationIdFilesPost.Raw,
  ElevenLabs.agents.conversations.files.BodyUploadFileV1ConvaiConversationsConversationIdFilesPost
> = bodyUploadFileV1ConvaiConversationsConversationIdFilesPostResponse;

export declare namespace BodyUploadFileV1ConvaiConversationsConversationIdFilesPost {
  export interface Raw {
    file: core.file.Uploadable;
  }
}

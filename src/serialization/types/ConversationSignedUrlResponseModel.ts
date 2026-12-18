import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationSignedUrlResponseModelRequest,
  conversationSignedUrlResponseModelResponse,
} from '../../api/types/ConversationSignedUrlResponseModel';

export const ConversationSignedUrlResponseModel: core.serialization.Schema<
  ConversationSignedUrlResponseModel.Raw,
  ElevenLabs.ConversationSignedUrlResponseModel
> = conversationSignedUrlResponseModelResponse;

export declare namespace ConversationSignedUrlResponseModel {
  export interface Raw {
    signed_url: string;
  }
}

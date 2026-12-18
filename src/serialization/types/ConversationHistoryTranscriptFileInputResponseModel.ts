import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptFileInputResponseModelRequest,
  conversationHistoryTranscriptFileInputResponseModelResponse,
} from '../../api/types/ConversationHistoryTranscriptFileInputResponseModel';

export const ConversationHistoryTranscriptFileInputResponseModel: core.serialization.Schema<
  ConversationHistoryTranscriptFileInputResponseModel.Raw,
  ElevenLabs.ConversationHistoryTranscriptFileInputResponseModel
> = conversationHistoryTranscriptFileInputResponseModelResponse;

export declare namespace ConversationHistoryTranscriptFileInputResponseModel {
  export interface Raw {
    file_id: string;
    original_filename: string;
    mime_type: string;
    file_url: string;
  }
}

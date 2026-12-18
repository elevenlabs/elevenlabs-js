import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationSummaryMessageModelRequest,
  conversationSummaryMessageModelResponse,
} from '../../api/types/ConversationSummaryMessageModel';
import type { ConversationSummaryMessageModelRole } from './ConversationSummaryMessageModelRole';

export const ConversationSummaryMessageModel: core.serialization.Schema<
  ConversationSummaryMessageModel.Raw,
  ElevenLabs.ConversationSummaryMessageModel
> = conversationSummaryMessageModelResponse;

export declare namespace ConversationSummaryMessageModel {
  export interface Raw {
    role: ConversationSummaryMessageModelRole.Raw;
    message: string;
  }
}

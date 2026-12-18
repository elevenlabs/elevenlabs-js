import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryMultivoiceMessageModelRequest,
  conversationHistoryMultivoiceMessageModelResponse,
} from '../../api/types/ConversationHistoryMultivoiceMessageModel';
import type { ConversationHistoryMultivoiceMessagePartModel } from './ConversationHistoryMultivoiceMessagePartModel';

export const ConversationHistoryMultivoiceMessageModel: core.serialization.Schema<
  ConversationHistoryMultivoiceMessageModel.Raw,
  ElevenLabs.ConversationHistoryMultivoiceMessageModel
> = conversationHistoryMultivoiceMessageModelResponse;

export declare namespace ConversationHistoryMultivoiceMessageModel {
  export interface Raw {
    parts: ConversationHistoryMultivoiceMessagePartModel.Raw[];
  }
}

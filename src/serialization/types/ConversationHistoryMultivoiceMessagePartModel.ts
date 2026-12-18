import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryMultivoiceMessagePartModelRequest,
  conversationHistoryMultivoiceMessagePartModelResponse,
} from '../../api/types/ConversationHistoryMultivoiceMessagePartModel';

export const ConversationHistoryMultivoiceMessagePartModel: core.serialization.Schema<
  ConversationHistoryMultivoiceMessagePartModel.Raw,
  ElevenLabs.ConversationHistoryMultivoiceMessagePartModel
> = conversationHistoryMultivoiceMessagePartModelResponse;

export declare namespace ConversationHistoryMultivoiceMessagePartModel {
  export interface Raw {
    text: string;
    voice_label: string | null;
    time_in_call_secs: number | null;
  }
}

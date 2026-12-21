import * as core from '../../core';
import {
  ConversationHistoryMultivoiceMessagePartModel,
  conversationHistoryMultivoiceMessagePartModel,
} from './ConversationHistoryMultivoiceMessagePartModel';

/**
 * Represents a message from a multi-voice agent.
 */
export interface ConversationHistoryMultivoiceMessageModel {
  parts: ConversationHistoryMultivoiceMessagePartModel[];
}
/**
 * zurg schema for the ConversationHistoryMultivoiceMessageModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryMultivoiceMessageModel: core.serialization.Schema<
  any,
  ConversationHistoryMultivoiceMessageModel
> = core.serialization.object({
  parts: core.serialization.list(
    core.serialization.lazy(() => conversationHistoryMultivoiceMessagePartModel),
  ),
});
export const conversationHistoryMultivoiceMessageModelResponse =
  conversationHistoryMultivoiceMessageModel;
export const conversationHistoryMultivoiceMessageModelRequest =
  conversationHistoryMultivoiceMessageModel;

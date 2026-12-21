import * as core from '../../core';

/**
 * Represents a single voice part of a multi-voice message.
 */
export interface ConversationHistoryMultivoiceMessagePartModel {
  text: string;
  voiceLabel?: string;
  timeInCallSecs?: number;
}
/**
 * zurg schema for the ConversationHistoryMultivoiceMessagePartModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryMultivoiceMessagePartModel: core.serialization.Schema<
  any,
  ConversationHistoryMultivoiceMessagePartModel
> = core.serialization.object({
  text: core.serialization.string(),
  voiceLabel: core.serialization.property('voice_label', core.serialization.string().optional()),
  timeInCallSecs: core.serialization.property(
    'time_in_call_secs',
    core.serialization.number().optional(),
  ),
});
export const conversationHistoryMultivoiceMessagePartModelResponse =
  conversationHistoryMultivoiceMessagePartModel;
export const conversationHistoryMultivoiceMessagePartModelRequest =
  conversationHistoryMultivoiceMessagePartModel;

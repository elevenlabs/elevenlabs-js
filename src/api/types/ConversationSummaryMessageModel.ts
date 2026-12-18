import * as core from '../../core';
import {
  ConversationSummaryMessageModelRole,
  conversationSummaryMessageModelRole,
} from './ConversationSummaryMessageModelRole';

export interface ConversationSummaryMessageModel {
  role: ConversationSummaryMessageModelRole;
  message: string;
}
/**
 * zurg schema for the ConversationSummaryMessageModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationSummaryMessageModel: core.serialization.Schema<
  any,
  ConversationSummaryMessageModel
> = core.serialization.object({
  role: core.serialization.lazy(() => conversationSummaryMessageModelRole),
  message: core.serialization.string(),
});
export const conversationSummaryMessageModelResponse = conversationSummaryMessageModel;
export const conversationSummaryMessageModelRequest = conversationSummaryMessageModel;

import * as core from '../../core';
import {
  ConversationInitiationClientDataSourceInfoSource,
  conversationInitiationClientDataSourceInfoSource,
} from './ConversationInitiationClientDataSourceInfoSource';

/**
 * Information about the source of conversation initiation
 */
export interface ConversationInitiationClientDataSourceInfo {
  /** Source of the conversation initiation */
  source?: ConversationInitiationClientDataSourceInfoSource;
  /** The SDK version number */
  version?: string;
}
/**
 * zurg schema for the ConversationInitiationClientDataSourceInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataSourceInfo: core.serialization.Schema<
  any,
  ConversationInitiationClientDataSourceInfo
> = core.serialization.object({
  source: core.serialization
    .lazy(() => conversationInitiationClientDataSourceInfoSource)
    .optional(),
  version: core.serialization.string().optional(),
});
export const conversationInitiationClientDataSourceInfoResponse =
  conversationInitiationClientDataSourceInfo;
export const conversationInitiationClientDataSourceInfoRequest =
  conversationInitiationClientDataSourceInfo;

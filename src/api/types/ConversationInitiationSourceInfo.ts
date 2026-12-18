import * as core from '../../core';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from './ConversationInitiationSource';

/**
 * Information about the source of conversation initiation
 */
export interface ConversationInitiationSourceInfo {
  /** Source of the conversation initiation */
  source?: ConversationInitiationSource;
  /** The SDK version number */
  version?: string;
}
/**
 * zurg schema for the ConversationInitiationSourceInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationSourceInfo: core.serialization.Schema<
  any,
  ConversationInitiationSourceInfo
> = core.serialization.object({
  source: core.serialization.lazy(() => conversationInitiationSource).optional(),
  version: core.serialization.string().optional(),
});
export const conversationInitiationSourceInfoResponse = conversationInitiationSourceInfo;
export const conversationInitiationSourceInfoRequest = conversationInitiationSourceInfo;

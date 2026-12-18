import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataWebhookRequest,
  conversationInitiationClientDataWebhookResponse,
} from '../../api/types/ConversationInitiationClientDataWebhook';
import type { ConversationInitiationClientDataWebhookRequestHeadersValue } from './ConversationInitiationClientDataWebhookRequestHeadersValue';

export const ConversationInitiationClientDataWebhook: core.serialization.Schema<
  ConversationInitiationClientDataWebhook.Raw,
  ElevenLabs.ConversationInitiationClientDataWebhook
> = conversationInitiationClientDataWebhookResponse;

export declare namespace ConversationInitiationClientDataWebhook {
  export interface Raw {
    url: string;
    request_headers: Record<string, ConversationInitiationClientDataWebhookRequestHeadersValue.Raw>;
  }
}

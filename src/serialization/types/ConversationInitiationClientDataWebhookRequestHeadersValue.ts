import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataWebhookRequestHeadersValueRequest,
  conversationInitiationClientDataWebhookRequestHeadersValueResponse,
} from '../../api/types/ConversationInitiationClientDataWebhookRequestHeadersValue';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const ConversationInitiationClientDataWebhookRequestHeadersValue: core.serialization.Schema<
  ConversationInitiationClientDataWebhookRequestHeadersValue.Raw,
  ElevenLabs.ConversationInitiationClientDataWebhookRequestHeadersValue
> = conversationInitiationClientDataWebhookRequestHeadersValueResponse;

export declare namespace ConversationInitiationClientDataWebhookRequestHeadersValue {
  export type Raw = string | ConvAiSecretLocator.Raw | ConvAiEnvVarLocator.Raw;
}

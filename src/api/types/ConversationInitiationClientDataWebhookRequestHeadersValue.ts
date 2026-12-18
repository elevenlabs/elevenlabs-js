import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type ConversationInitiationClientDataWebhookRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiEnvVarLocator;

export const conversationInitiationClientDataWebhookRequestHeadersValue: core.serialization.Schema<
  any,
  ConversationInitiationClientDataWebhookRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const conversationInitiationClientDataWebhookRequestHeadersValueResponse =
  conversationInitiationClientDataWebhookRequestHeadersValue;
export const conversationInitiationClientDataWebhookRequestHeadersValueRequest =
  conversationInitiationClientDataWebhookRequestHeadersValue;

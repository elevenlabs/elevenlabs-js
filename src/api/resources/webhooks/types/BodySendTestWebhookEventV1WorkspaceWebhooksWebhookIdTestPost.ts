import * as core from '../../../../core';
import { WebhookTypes, webhookTypes } from '../../../types/WebhookTypes';

export interface BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost {
  webhookType: WebhookTypes;
}
/**
 * zurg schema for the BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost: core.serialization.Schema<
  any,
  BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost
> = core.serialization.object({
  webhookType: core.serialization.property(
    'webhook_type',
    core.serialization.lazy(() => webhookTypes),
  ),
});
export const bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostResponse =
  bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost;
export const bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostRequest =
  bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost;

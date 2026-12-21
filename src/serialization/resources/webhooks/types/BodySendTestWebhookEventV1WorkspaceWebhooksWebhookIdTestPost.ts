import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostRequest,
  bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostResponse,
} from '../../../../api/resources/webhooks/types/BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost';
import type { WebhookTypes } from '../../../types/WebhookTypes';

export const BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost: core.serialization.Schema<
  BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost.Raw,
  ElevenLabs.webhooks.BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost
> = bodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostResponse;

export declare namespace BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost {
  export interface Raw {
    webhook_type: WebhookTypes.Raw;
  }
}

import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest,
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostResponse,
} from '../../../../api/resources/webhooks/types/BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost';
import type { WebhookHmacSettings } from '../../../types/WebhookHmacSettings';

export const BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost: core.serialization.Schema<
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost.Raw,
  ElevenLabs.webhooks.BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost
> = bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostResponse;

export declare namespace BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost {
  export interface Raw {
    settings: WebhookHmacSettings.Raw;
  }
}

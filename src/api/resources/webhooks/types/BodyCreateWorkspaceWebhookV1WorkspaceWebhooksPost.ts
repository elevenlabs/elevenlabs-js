import * as core from '../../../../core';
import { WebhookHmacSettings, webhookHmacSettings } from '../../../types/WebhookHmacSettings';

export interface BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost {
  /** Settings for creating an HMAC-authenticated webhook */
  settings: WebhookHmacSettings;
}
/**
 * zurg schema for the BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost: core.serialization.Schema<
  any,
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost
> = core.serialization.object({
  settings: core.serialization.lazy(() => webhookHmacSettings),
});
export const bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostResponse =
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost;
export const bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest =
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost;

import * as core from '../../core';
import { WebhookAuthMethodType, webhookAuthMethodType } from './WebhookAuthMethodType';
import {
  WorkspaceWebhookUsageResponseModel,
  workspaceWebhookUsageResponseModel,
} from './WorkspaceWebhookUsageResponseModel';
import { WorkspaceWebhookEventType, workspaceWebhookEventType } from './WorkspaceWebhookEventType';

export interface WorkspaceWebhookResponseModel {
  /** The display name for this webhook. */
  name: string;
  /** The unique ID for this webhook. */
  webhookId: string;
  /** The HTTPS callback URL that is called when this webhook is triggered in the platform. */
  webhookUrl: string;
  /** Whether the webhook has been manually disabled by a user. */
  isDisabled: boolean;
  /** Whether the webhook has been automatically disabled due to repeated consecutive failures over a long period of time. */
  isAutoDisabled: boolean;
  /** Original creation time of the webhook. */
  createdAtUnix: number;
  authType: WebhookAuthMethodType;
  /** The list of products that are currently configured to trigger this webhook. */
  usage?: WorkspaceWebhookUsageResponseModel[];
  /** The workspace-level events this webhook is currently subscribed to. Only populated when usages are requested. */
  events?: WorkspaceWebhookEventType[];
  /** The most recent error code returned from the callback URL. */
  mostRecentFailureErrorCode?: number;
  /** The most recent time the webhook failed, failures are any non-200 codes returned by the callback URL. */
  mostRecentFailureTimestamp?: number;
}
/**
 * zurg schema for the WorkspaceWebhookResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceWebhookResponseModel: core.serialization.Schema<
  any,
  WorkspaceWebhookResponseModel
> = core.serialization.object({
  name: core.serialization.string(),
  webhookId: core.serialization.property('webhook_id', core.serialization.string()),
  webhookUrl: core.serialization.property('webhook_url', core.serialization.string()),
  isDisabled: core.serialization.property('is_disabled', core.serialization.boolean()),
  isAutoDisabled: core.serialization.property('is_auto_disabled', core.serialization.boolean()),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  authType: core.serialization.property(
    'auth_type',
    core.serialization.lazy(() => webhookAuthMethodType),
  ),
  usage: core.serialization
    .list(core.serialization.lazy(() => workspaceWebhookUsageResponseModel))
    .optional(),
  events: core.serialization
    .list(core.serialization.lazy(() => workspaceWebhookEventType))
    .optional(),
  mostRecentFailureErrorCode: core.serialization.property(
    'most_recent_failure_error_code',
    core.serialization.number().optional(),
  ),
  mostRecentFailureTimestamp: core.serialization.property(
    'most_recent_failure_timestamp',
    core.serialization.number().optional(),
  ),
});
export const workspaceWebhookResponseModelResponse = workspaceWebhookResponseModel;
export const workspaceWebhookResponseModelRequest = workspaceWebhookResponseModel;

import * as core from '../../../../core';
import {
  WorkspaceWebhookEventType,
  workspaceWebhookEventType,
} from '../../../types/WorkspaceWebhookEventType';

export interface BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch {
  /** Whether to disable or enable the webhook */
  isDisabled: boolean;
  /** The display name of the webhook (used for display purposes only). */
  name: string;
  /** Whether to enable automatic retries for transient failures (5xx, 429, timeout) */
  retryEnabled?: boolean;
  /** A list of request headers to include with the webhook delivery (optional) */
  requestHeaders?: Record<string, string>;
  /** The complete set of workspace-level events this webhook should be subscribed to. The webhook is added to the events in the list and removed from any not in the list. Omit to leave the current event subscriptions unchanged. */
  events?: WorkspaceWebhookEventType[];
  /** Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards. */
  logRedactedFields?: string[];
}
/**
 * zurg schema for the BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch: core.serialization.Schema<
  any,
  BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch
> = core.serialization.object({
  isDisabled: core.serialization.property('is_disabled', core.serialization.boolean()),
  name: core.serialization.string(),
  retryEnabled: core.serialization.property(
    'retry_enabled',
    core.serialization.boolean().optional(),
  ),
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  events: core.serialization
    .list(core.serialization.lazy(() => workspaceWebhookEventType))
    .optional(),
  logRedactedFields: core.serialization.property(
    'log_redacted_fields',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse =
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch;
export const bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest =
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch;

import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest,
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse,
} from '../../../../api/resources/webhooks/types/BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch';
import type { WorkspaceWebhookEventType } from '../../../types/WorkspaceWebhookEventType';

export const BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch: core.serialization.Schema<
  BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch.Raw,
  ElevenLabs.webhooks.BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch
> = bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse;

export declare namespace BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch {
  export interface Raw {
    is_disabled: boolean;
    name: string;
    retry_enabled?: boolean | null;
    request_headers?: Record<string, string> | null;
    events?: WorkspaceWebhookEventType.Raw[] | null;
    log_redacted_fields?: string[] | null;
  }
}

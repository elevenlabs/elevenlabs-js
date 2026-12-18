import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceWebhookResponseModelRequest,
  workspaceWebhookResponseModelResponse,
} from '../../api/types/WorkspaceWebhookResponseModel';
import type { WebhookAuthMethodType } from './WebhookAuthMethodType';
import type { WorkspaceWebhookEventType } from './WorkspaceWebhookEventType';
import type { WorkspaceWebhookUsageResponseModel } from './WorkspaceWebhookUsageResponseModel';

export const WorkspaceWebhookResponseModel: core.serialization.Schema<
  WorkspaceWebhookResponseModel.Raw,
  ElevenLabs.WorkspaceWebhookResponseModel
> = workspaceWebhookResponseModelResponse;

export declare namespace WorkspaceWebhookResponseModel {
  export interface Raw {
    name: string;
    webhook_id: string;
    webhook_url: string;
    is_disabled: boolean;
    is_auto_disabled: boolean;
    created_at_unix: number;
    auth_type: WebhookAuthMethodType.Raw;
    usage?: WorkspaceWebhookUsageResponseModel.Raw[] | null;
    events?: WorkspaceWebhookEventType.Raw[] | null;
    most_recent_failure_error_code?: number | null;
    most_recent_failure_timestamp?: number | null;
  }
}

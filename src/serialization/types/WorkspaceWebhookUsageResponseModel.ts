import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceWebhookUsageResponseModelRequest,
  workspaceWebhookUsageResponseModelResponse,
} from '../../api/types/WorkspaceWebhookUsageResponseModel';
import type { WebhookUsageType } from './WebhookUsageType';

export const WorkspaceWebhookUsageResponseModel: core.serialization.Schema<
  WorkspaceWebhookUsageResponseModel.Raw,
  ElevenLabs.WorkspaceWebhookUsageResponseModel
> = workspaceWebhookUsageResponseModelResponse;

export declare namespace WorkspaceWebhookUsageResponseModel {
  export interface Raw {
    usage_type: WebhookUsageType.Raw;
  }
}

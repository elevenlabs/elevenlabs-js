import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceWebhookListResponseModelRequest,
  workspaceWebhookListResponseModelResponse,
} from '../../api/types/WorkspaceWebhookListResponseModel';
import type { WorkspaceWebhookResponseModel } from './WorkspaceWebhookResponseModel';

export const WorkspaceWebhookListResponseModel: core.serialization.Schema<
  WorkspaceWebhookListResponseModel.Raw,
  ElevenLabs.WorkspaceWebhookListResponseModel
> = workspaceWebhookListResponseModelResponse;

export declare namespace WorkspaceWebhookListResponseModel {
  export interface Raw {
    webhooks: WorkspaceWebhookResponseModel.Raw[];
  }
}

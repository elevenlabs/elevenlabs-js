import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceCreateWebhookResponseModelRequest,
  workspaceCreateWebhookResponseModelResponse,
} from '../../api/types/WorkspaceCreateWebhookResponseModel';

export const WorkspaceCreateWebhookResponseModel: core.serialization.Schema<
  WorkspaceCreateWebhookResponseModel.Raw,
  ElevenLabs.WorkspaceCreateWebhookResponseModel
> = workspaceCreateWebhookResponseModelResponse;

export declare namespace WorkspaceCreateWebhookResponseModel {
  export interface Raw {
    webhook_id: string;
    webhook_secret?: string | null;
  }
}

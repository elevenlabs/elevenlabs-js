import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteWorkspaceWebhookResponseModelRequest,
  deleteWorkspaceWebhookResponseModelResponse,
} from '../../api/types/DeleteWorkspaceWebhookResponseModel';

export const DeleteWorkspaceWebhookResponseModel: core.serialization.Schema<
  DeleteWorkspaceWebhookResponseModel.Raw,
  ElevenLabs.DeleteWorkspaceWebhookResponseModel
> = deleteWorkspaceWebhookResponseModelResponse;

export declare namespace DeleteWorkspaceWebhookResponseModel {
  export interface Raw {
    status: string;
  }
}

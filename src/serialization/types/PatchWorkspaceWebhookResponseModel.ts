import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  patchWorkspaceWebhookResponseModelRequest,
  patchWorkspaceWebhookResponseModelResponse,
} from '../../api/types/PatchWorkspaceWebhookResponseModel';

export const PatchWorkspaceWebhookResponseModel: core.serialization.Schema<
  PatchWorkspaceWebhookResponseModel.Raw,
  ElevenLabs.PatchWorkspaceWebhookResponseModel
> = patchWorkspaceWebhookResponseModelResponse;

export declare namespace PatchWorkspaceWebhookResponseModel {
  export interface Raw {
    status: string;
  }
}

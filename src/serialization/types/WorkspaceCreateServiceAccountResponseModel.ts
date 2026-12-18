import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceCreateServiceAccountResponseModelRequest,
  workspaceCreateServiceAccountResponseModelResponse,
} from '../../api/types/WorkspaceCreateServiceAccountResponseModel';

export const WorkspaceCreateServiceAccountResponseModel: core.serialization.Schema<
  WorkspaceCreateServiceAccountResponseModel.Raw,
  ElevenLabs.WorkspaceCreateServiceAccountResponseModel
> = workspaceCreateServiceAccountResponseModelResponse;

export declare namespace WorkspaceCreateServiceAccountResponseModel {
  export interface Raw {
    'service-account-user-id': string;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceServiceAccountListResponseModelRequest,
  workspaceServiceAccountListResponseModelResponse,
} from '../../api/types/WorkspaceServiceAccountListResponseModel';
import type { WorkspaceServiceAccountResponseModel } from './WorkspaceServiceAccountResponseModel';

export const WorkspaceServiceAccountListResponseModel: core.serialization.Schema<
  WorkspaceServiceAccountListResponseModel.Raw,
  ElevenLabs.WorkspaceServiceAccountListResponseModel
> = workspaceServiceAccountListResponseModelResponse;

export declare namespace WorkspaceServiceAccountListResponseModel {
  export interface Raw {
    'service-accounts': WorkspaceServiceAccountResponseModel.Raw[];
  }
}

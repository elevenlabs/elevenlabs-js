import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateResellerWorkspaceRequestRequest,
  updateResellerWorkspaceRequestResponse,
} from '../../../../../../api/resources/reception/resources/workspaces/types/UpdateResellerWorkspaceRequest';

export const UpdateResellerWorkspaceRequest: core.serialization.Schema<
  UpdateResellerWorkspaceRequest.Raw,
  ElevenLabs.reception.workspaces.UpdateResellerWorkspaceRequest
> = updateResellerWorkspaceRequestResponse;

export declare namespace UpdateResellerWorkspaceRequest {
  export interface Raw {
    metadata?: Record<string, string> | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspaceSoftDeleteResponseRequest,
  resellerWorkspaceSoftDeleteResponseResponse,
} from '../../api/types/ResellerWorkspaceSoftDeleteResponse';

export const ResellerWorkspaceSoftDeleteResponse: core.serialization.Schema<
  ResellerWorkspaceSoftDeleteResponse.Raw,
  ElevenLabs.ResellerWorkspaceSoftDeleteResponse
> = resellerWorkspaceSoftDeleteResponseResponse;

export declare namespace ResellerWorkspaceSoftDeleteResponse {
  export interface Raw {
    workspace_id: string;
    is_deleted: boolean;
  }
}

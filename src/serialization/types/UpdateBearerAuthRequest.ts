import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateBearerAuthRequestRequest,
  updateBearerAuthRequestResponse,
} from '../../api/types/UpdateBearerAuthRequest';

export const UpdateBearerAuthRequest: core.serialization.Schema<
  UpdateBearerAuthRequest.Raw,
  ElevenLabs.UpdateBearerAuthRequest
> = updateBearerAuthRequestResponse;

export declare namespace UpdateBearerAuthRequest {
  export interface Raw {
    provider?: string | null;
    token?: string | null;
  }
}

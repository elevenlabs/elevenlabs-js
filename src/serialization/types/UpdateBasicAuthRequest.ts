import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateBasicAuthRequestRequest,
  updateBasicAuthRequestResponse,
} from '../../api/types/UpdateBasicAuthRequest';

export const UpdateBasicAuthRequest: core.serialization.Schema<
  UpdateBasicAuthRequest.Raw,
  ElevenLabs.UpdateBasicAuthRequest
> = updateBasicAuthRequestResponse;

export declare namespace UpdateBasicAuthRequest {
  export interface Raw {
    provider?: string | null;
    username?: string | null;
    password?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateMtlsAuthRequestRequest,
  updateMtlsAuthRequestResponse,
} from '../../api/types/UpdateMtlsAuthRequest';

export const UpdateMtlsAuthRequest: core.serialization.Schema<
  UpdateMtlsAuthRequest.Raw,
  ElevenLabs.UpdateMtlsAuthRequest
> = updateMtlsAuthRequestResponse;

export declare namespace UpdateMtlsAuthRequest {
  export interface Raw {
    provider?: string | null;
    client_certificate?: string | null;
    client_key?: string | null;
    ca_certificate?: string | null;
    key_passphrase?: string | null;
  }
}

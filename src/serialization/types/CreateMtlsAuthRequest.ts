import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createMtlsAuthRequestRequest,
  createMtlsAuthRequestResponse,
} from '../../api/types/CreateMtlsAuthRequest';

export const CreateMtlsAuthRequest: core.serialization.Schema<
  CreateMtlsAuthRequest.Raw,
  ElevenLabs.CreateMtlsAuthRequest
> = createMtlsAuthRequestResponse;

export declare namespace CreateMtlsAuthRequest {
  export interface Raw {
    name: string;
    provider: string;
    client_certificate: string;
    client_key: string;
    ca_certificate?: string | null;
    key_passphrase?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createPrivateKeyJwtRequestRequest,
  createPrivateKeyJwtRequestResponse,
} from '../../api/types/CreatePrivateKeyJwtRequest';
import type { CreatePrivateKeyJwtRequestAlgorithm } from './CreatePrivateKeyJwtRequestAlgorithm';

export const CreatePrivateKeyJwtRequest: core.serialization.Schema<
  CreatePrivateKeyJwtRequest.Raw,
  ElevenLabs.CreatePrivateKeyJwtRequest
> = createPrivateKeyJwtRequestResponse;

export declare namespace CreatePrivateKeyJwtRequest {
  export interface Raw {
    name: string;
    provider: string;
    algorithm?: CreatePrivateKeyJwtRequestAlgorithm.Raw | null;
    key_id?: string | null;
    issuer: string;
    audience: string;
    subject: string;
    expiration_seconds?: number | null;
    extra_params?: Record<string, string> | null;
    extra_headers?: Record<string, string> | null;
    secret_key: string;
  }
}

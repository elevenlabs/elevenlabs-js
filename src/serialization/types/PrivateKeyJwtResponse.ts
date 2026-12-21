import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  privateKeyJwtResponseRequest,
  privateKeyJwtResponseResponse,
} from '../../api/types/PrivateKeyJwtResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';
import type { PrivateKeyJwtResponseAlgorithm } from './PrivateKeyJwtResponseAlgorithm';

export const PrivateKeyJwtResponse: core.serialization.Schema<
  PrivateKeyJwtResponse.Raw,
  ElevenLabs.PrivateKeyJwtResponse
> = privateKeyJwtResponseResponse;

export declare namespace PrivateKeyJwtResponse {
  export interface Raw {
    name: string;
    provider: string;
    algorithm?: PrivateKeyJwtResponseAlgorithm.Raw | null;
    key_id?: string | null;
    issuer: string;
    audience: string;
    subject: string;
    expiration_seconds?: number | null;
    extra_params?: Record<string, string> | null;
    extra_headers?: Record<string, string> | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

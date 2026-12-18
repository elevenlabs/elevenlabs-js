import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mtlsAuthResponseRequest,
  mtlsAuthResponseResponse,
} from '../../api/types/MtlsAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const MtlsAuthResponse: core.serialization.Schema<
  MtlsAuthResponse.Raw,
  ElevenLabs.MtlsAuthResponse
> = mtlsAuthResponseResponse;

export declare namespace MtlsAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

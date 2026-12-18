import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  refreshTokenAuthResponseRequest,
  refreshTokenAuthResponseResponse,
} from '../../api/types/RefreshTokenAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const RefreshTokenAuthResponse: core.serialization.Schema<
  RefreshTokenAuthResponse.Raw,
  ElevenLabs.RefreshTokenAuthResponse
> = refreshTokenAuthResponseResponse;

export declare namespace RefreshTokenAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    client_id: string;
    token_url: string;
    scopes?: string[] | null;
    extra_params?: Record<string, string> | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oAuth2JwtResponseRequest,
  oAuth2JwtResponseResponse,
} from '../../api/types/OAuth2JwtResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';
import type { OAuth2JwtResponseAlgorithm } from './OAuth2JwtResponseAlgorithm';
import type { OAuth2JwtResponseJwtUsage } from './OAuth2JwtResponseJwtUsage';
import type { OAuth2JwtResponseTokenResponseField } from './OAuth2JwtResponseTokenResponseField';

export const OAuth2JwtResponse: core.serialization.Schema<
  OAuth2JwtResponse.Raw,
  ElevenLabs.OAuth2JwtResponse
> = oAuth2JwtResponseResponse;

export declare namespace OAuth2JwtResponse {
  export interface Raw {
    name: string;
    provider: string;
    algorithm?: OAuth2JwtResponseAlgorithm.Raw | null;
    key_id?: string | null;
    issuer: string;
    audience: string;
    subject: string;
    expiration_seconds?: number | null;
    extra_params?: Record<string, string> | null;
    extra_headers?: Record<string, string> | null;
    token_url: string;
    scopes?: string[] | null;
    token_response_field?: OAuth2JwtResponseTokenResponseField.Raw | null;
    jwt_usage?: OAuth2JwtResponseJwtUsage.Raw | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

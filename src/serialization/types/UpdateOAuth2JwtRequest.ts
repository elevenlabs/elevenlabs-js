import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateOAuth2JwtRequestRequest,
  updateOAuth2JwtRequestResponse,
} from '../../api/types/UpdateOAuth2JwtRequest';
import type { UpdateOAuth2JwtRequestAlgorithm } from './UpdateOAuth2JwtRequestAlgorithm';
import type { UpdateOAuth2JwtRequestJwtUsage } from './UpdateOAuth2JwtRequestJwtUsage';
import type { UpdateOAuth2JwtRequestTokenResponseField } from './UpdateOAuth2JwtRequestTokenResponseField';

export const UpdateOAuth2JwtRequest: core.serialization.Schema<
  UpdateOAuth2JwtRequest.Raw,
  ElevenLabs.UpdateOAuth2JwtRequest
> = updateOAuth2JwtRequestResponse;

export declare namespace UpdateOAuth2JwtRequest {
  export interface Raw {
    provider?: string | null;
    algorithm?: UpdateOAuth2JwtRequestAlgorithm.Raw | null;
    key_id?: string | null;
    issuer?: string | null;
    audience?: string | null;
    subject?: string | null;
    expiration_seconds?: number | null;
    extra_params?: Record<string, string> | null;
    scopes?: string[] | null;
    token_response_field?: UpdateOAuth2JwtRequestTokenResponseField.Raw | null;
    jwt_usage?: UpdateOAuth2JwtRequestJwtUsage.Raw | null;
    extra_headers?: Record<string, string> | null;
    secret_key?: string | null;
  }
}

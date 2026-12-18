import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createOAuth2JwtRequestRequest,
  createOAuth2JwtRequestResponse,
} from '../../api/types/CreateOAuth2JwtRequest';
import type { CreateOAuth2JwtRequestAlgorithm } from './CreateOAuth2JwtRequestAlgorithm';
import type { CreateOAuth2JwtRequestJwtUsage } from './CreateOAuth2JwtRequestJwtUsage';
import type { CreateOAuth2JwtRequestTokenResponseField } from './CreateOAuth2JwtRequestTokenResponseField';

export const CreateOAuth2JwtRequest: core.serialization.Schema<
  CreateOAuth2JwtRequest.Raw,
  ElevenLabs.CreateOAuth2JwtRequest
> = createOAuth2JwtRequestResponse;

export declare namespace CreateOAuth2JwtRequest {
  export interface Raw {
    name: string;
    provider: string;
    algorithm?: CreateOAuth2JwtRequestAlgorithm.Raw | null;
    key_id?: string | null;
    issuer: string;
    audience: string;
    subject: string;
    expiration_seconds?: number | null;
    extra_params?: Record<string, string> | null;
    extra_headers?: Record<string, string> | null;
    token_url: string;
    scopes?: string[] | null;
    token_response_field?: CreateOAuth2JwtRequestTokenResponseField.Raw | null;
    jwt_usage?: CreateOAuth2JwtRequestJwtUsage.Raw | null;
    secret_key: string;
  }
}

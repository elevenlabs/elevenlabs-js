import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oAuth2ClientCredsResponseRequest,
  oAuth2ClientCredsResponseResponse,
} from '../../api/types/OAuth2ClientCredsResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const OAuth2ClientCredsResponse: core.serialization.Schema<
  OAuth2ClientCredsResponse.Raw,
  ElevenLabs.OAuth2ClientCredsResponse
> = oAuth2ClientCredsResponseResponse;

export declare namespace OAuth2ClientCredsResponse {
  export interface Raw {
    name: string;
    provider: string;
    client_id: string;
    token_url: string;
    scopes?: string[] | null;
    extra_params?: Record<string, string> | null;
    basic_auth_in_header?: boolean | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
    custom_headers?: Record<string, string> | null;
  }
}

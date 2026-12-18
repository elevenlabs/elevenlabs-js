import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oAuth2PasswordGrantResponseRequest,
  oAuth2PasswordGrantResponseResponse,
} from '../../api/types/OAuth2PasswordGrantResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const OAuth2PasswordGrantResponse: core.serialization.Schema<
  OAuth2PasswordGrantResponse.Raw,
  ElevenLabs.OAuth2PasswordGrantResponse
> = oAuth2PasswordGrantResponseResponse;

export declare namespace OAuth2PasswordGrantResponse {
  export interface Raw {
    name: string;
    provider: string;
    token_url: string;
    username: string;
    credential_id: string;
    scopes?: string[] | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

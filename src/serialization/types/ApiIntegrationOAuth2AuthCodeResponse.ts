import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationOAuth2AuthCodeResponseRequest,
  apiIntegrationOAuth2AuthCodeResponseResponse,
} from '../../api/types/ApiIntegrationOAuth2AuthCodeResponse';
import type { ApiIntegrationOAuth2AuthCodeResponseScopeSeparator } from './ApiIntegrationOAuth2AuthCodeResponseScopeSeparator';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const ApiIntegrationOAuth2AuthCodeResponse: core.serialization.Schema<
  ApiIntegrationOAuth2AuthCodeResponse.Raw,
  ElevenLabs.ApiIntegrationOAuth2AuthCodeResponse
> = apiIntegrationOAuth2AuthCodeResponseResponse;

export declare namespace ApiIntegrationOAuth2AuthCodeResponse {
  export interface Raw {
    name: string;
    provider: string;
    token_url: string;
    scopes?: string[] | null;
    scope_separator?: ApiIntegrationOAuth2AuthCodeResponseScopeSeparator.Raw | null;
    expires_at: string;
    integration_id: string;
    credential_id: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

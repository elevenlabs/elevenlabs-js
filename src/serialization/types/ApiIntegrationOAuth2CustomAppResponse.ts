import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationOAuth2CustomAppResponseRequest,
  apiIntegrationOAuth2CustomAppResponseResponse,
} from '../../api/types/ApiIntegrationOAuth2CustomAppResponse';
import type { ApiIntegrationOAuth2CustomAppResponseScopeSeparator } from './ApiIntegrationOAuth2CustomAppResponseScopeSeparator';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const ApiIntegrationOAuth2CustomAppResponse: core.serialization.Schema<
  ApiIntegrationOAuth2CustomAppResponse.Raw,
  ElevenLabs.ApiIntegrationOAuth2CustomAppResponse
> = apiIntegrationOAuth2CustomAppResponseResponse;

export declare namespace ApiIntegrationOAuth2CustomAppResponse {
  export interface Raw {
    name: string;
    provider: string;
    token_url: string;
    scopes?: string[] | null;
    scope_separator?: ApiIntegrationOAuth2CustomAppResponseScopeSeparator.Raw | null;
    expires_at: string;
    integration_id: string;
    credential_id: string;
    client_id: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

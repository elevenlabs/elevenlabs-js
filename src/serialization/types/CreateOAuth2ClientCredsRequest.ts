import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createOAuth2ClientCredsRequestRequest,
  createOAuth2ClientCredsRequestResponse,
} from '../../api/types/CreateOAuth2ClientCredsRequest';

export const CreateOAuth2ClientCredsRequest: core.serialization.Schema<
  CreateOAuth2ClientCredsRequest.Raw,
  ElevenLabs.CreateOAuth2ClientCredsRequest
> = createOAuth2ClientCredsRequestResponse;

export declare namespace CreateOAuth2ClientCredsRequest {
  export interface Raw {
    name: string;
    provider: string;
    client_id: string;
    token_url: string;
    scopes?: string[] | null;
    extra_params?: Record<string, string> | null;
    basic_auth_in_header?: boolean | null;
    client_secret: string;
    custom_headers?: Record<string, string> | null;
  }
}

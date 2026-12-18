import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateOAuth2ClientCredsRequestRequest,
  updateOAuth2ClientCredsRequestResponse,
} from '../../api/types/UpdateOAuth2ClientCredsRequest';

export const UpdateOAuth2ClientCredsRequest: core.serialization.Schema<
  UpdateOAuth2ClientCredsRequest.Raw,
  ElevenLabs.UpdateOAuth2ClientCredsRequest
> = updateOAuth2ClientCredsRequestResponse;

export declare namespace UpdateOAuth2ClientCredsRequest {
  export interface Raw {
    provider?: string | null;
    client_id?: string | null;
    scopes?: string[] | null;
    extra_params?: Record<string, string> | null;
    basic_auth_in_header?: boolean | null;
    client_secret?: string | null;
    custom_headers?: Record<string, string> | null;
  }
}

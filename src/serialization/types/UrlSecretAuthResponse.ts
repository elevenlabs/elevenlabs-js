import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  urlSecretAuthResponseRequest,
  urlSecretAuthResponseResponse,
} from '../../api/types/UrlSecretAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const UrlSecretAuthResponse: core.serialization.Schema<
  UrlSecretAuthResponse.Raw,
  ElevenLabs.UrlSecretAuthResponse
> = urlSecretAuthResponseResponse;

export declare namespace UrlSecretAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

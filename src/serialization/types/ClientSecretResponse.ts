import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientSecretResponseRequest,
  clientSecretResponseResponse,
} from '../../api/types/ClientSecretResponse';
import type { OpenAiSessionConfigOutput } from './OpenAiSessionConfigOutput';

export const ClientSecretResponse: core.serialization.Schema<
  ClientSecretResponse.Raw,
  ElevenLabs.ClientSecretResponse
> = clientSecretResponseResponse;

export declare namespace ClientSecretResponse {
  export interface Raw {
    value: string;
    expires_at: number;
    session?: OpenAiSessionConfigOutput.Raw | null;
  }
}

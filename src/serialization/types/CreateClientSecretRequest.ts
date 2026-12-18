import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createClientSecretRequestRequest,
  createClientSecretRequestResponse,
} from '../../api/types/CreateClientSecretRequest';
import type { ExpiresAfter } from './ExpiresAfter';
import type { OpenAiSessionConfigInput } from './OpenAiSessionConfigInput';

export const CreateClientSecretRequest: core.serialization.Schema<
  CreateClientSecretRequest.Raw,
  ElevenLabs.CreateClientSecretRequest
> = createClientSecretRequestResponse;

export declare namespace CreateClientSecretRequest {
  export interface Raw {
    session?: OpenAiSessionConfigInput.Raw | null;
    expires_after?: ExpiresAfter.Raw | null;
  }
}

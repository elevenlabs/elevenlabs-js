import * as core from '../../core';
import { OpenAiSessionConfigInput, openAiSessionConfigInput } from './OpenAiSessionConfigInput';
import { ExpiresAfter, expiresAfter } from './ExpiresAfter';

export interface CreateClientSecretRequest {
  session?: OpenAiSessionConfigInput;
  expiresAfter?: ExpiresAfter;
}
/**
 * zurg schema for the CreateClientSecretRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createClientSecretRequest: core.serialization.Schema<any, CreateClientSecretRequest> =
  core.serialization.object({
    session: core.serialization.lazy(() => openAiSessionConfigInput).optional(),
    expiresAfter: core.serialization.property(
      'expires_after',
      core.serialization.lazy(() => expiresAfter).optional(),
    ),
  });
export const createClientSecretRequestResponse = createClientSecretRequest;
export const createClientSecretRequestRequest = createClientSecretRequest;

import * as core from '../../core';
import { OpenAiSessionConfigOutput, openAiSessionConfigOutput } from './OpenAiSessionConfigOutput';

export interface ClientSecretResponse {
  value: string;
  expiresAt: number;
  session?: OpenAiSessionConfigOutput;
}
/**
 * zurg schema for the ClientSecretResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientSecretResponse: core.serialization.Schema<any, ClientSecretResponse> =
  core.serialization.object({
    value: core.serialization.string(),
    expiresAt: core.serialization.property('expires_at', core.serialization.number()),
    session: core.serialization.lazy(() => openAiSessionConfigOutput).optional(),
  });
export const clientSecretResponseResponse = clientSecretResponse;
export const clientSecretResponseRequest = clientSecretResponse;

import * as core from '../../core';

export interface SpeechEngineAuthConfig {
  /** If true, starting a conversation with the speech engine requires a signed URL or token from an authorized caller, rather than only its ID */
  enableAuth?: boolean;
}
/**
 * zurg schema for the SpeechEngineAuthConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineAuthConfig: core.serialization.Schema<any, SpeechEngineAuthConfig> =
  core.serialization.object({
    enableAuth: core.serialization.property('enable_auth', core.serialization.boolean().optional()),
  });
export const speechEngineAuthConfigResponse = speechEngineAuthConfig;
export const speechEngineAuthConfigRequest = speechEngineAuthConfig;

import * as core from '../../core';
import {
  SpeechEngineConfigRequestHeadersValue,
  speechEngineConfigRequestHeadersValue,
} from './SpeechEngineConfigRequestHeadersValue';

export interface SpeechEngineConfig {
  /** The WebSocket URL for the transcript server */
  wsUrl: string;
  /** Headers to include in the WebSocket connection request */
  requestHeaders?: Record<string, SpeechEngineConfigRequestHeadersValue>;
}
/**
 * zurg schema for the SpeechEngineConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineConfig: core.serialization.Schema<any, SpeechEngineConfig> =
  core.serialization.object({
    wsUrl: core.serialization.property('ws_url', core.serialization.string()),
    requestHeaders: core.serialization.property(
      'request_headers',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => speechEngineConfigRequestHeadersValue),
        )
        .optional(),
    ),
  });
export const speechEngineConfigResponse = speechEngineConfig;
export const speechEngineConfigRequest = speechEngineConfig;

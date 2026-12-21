import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineConfigRequest,
  speechEngineConfigResponse,
} from '../../api/types/SpeechEngineConfig';
import type { SpeechEngineConfigRequestHeadersValue } from './SpeechEngineConfigRequestHeadersValue';

export const SpeechEngineConfig: core.serialization.Schema<
  SpeechEngineConfig.Raw,
  ElevenLabs.SpeechEngineConfig
> = speechEngineConfigResponse;

export declare namespace SpeechEngineConfig {
  export interface Raw {
    ws_url: string;
    request_headers?: Record<string, SpeechEngineConfigRequestHeadersValue.Raw> | null;
  }
}

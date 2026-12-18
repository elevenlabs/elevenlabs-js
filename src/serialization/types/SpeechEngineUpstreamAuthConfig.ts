import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineUpstreamAuthConfigRequest,
  speechEngineUpstreamAuthConfigResponse,
} from '../../api/types/SpeechEngineUpstreamAuthConfig';
import type { SpeechEnginePublicJwk } from './SpeechEnginePublicJwk';

export const SpeechEngineUpstreamAuthConfig: core.serialization.Schema<
  SpeechEngineUpstreamAuthConfig.Raw,
  ElevenLabs.SpeechEngineUpstreamAuthConfig
> = speechEngineUpstreamAuthConfigResponse;

export declare namespace SpeechEngineUpstreamAuthConfig {
  export interface Raw {
    issuer?: string | null;
    keys?: SpeechEnginePublicJwk.Raw[] | null;
  }
}

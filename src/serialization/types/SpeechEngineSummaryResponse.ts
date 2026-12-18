import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineSummaryResponseRequest,
  speechEngineSummaryResponseResponse,
} from '../../api/types/SpeechEngineSummaryResponse';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const SpeechEngineSummaryResponse: core.serialization.Schema<
  SpeechEngineSummaryResponse.Raw,
  ElevenLabs.SpeechEngineSummaryResponse
> = speechEngineSummaryResponseResponse;

export declare namespace SpeechEngineSummaryResponse {
  export interface Raw {
    speech_engine_id: string;
    name: string;
    voice_id: string;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    tags: string[];
    access_info: ResourceAccessInfo.Raw;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentHoldAudioConfigRequest,
  agentHoldAudioConfigResponse,
} from '../../api/types/AgentHoldAudioConfig';

export const AgentHoldAudioConfig: core.serialization.Schema<
  AgentHoldAudioConfig.Raw,
  ElevenLabs.AgentHoldAudioConfig
> = agentHoldAudioConfigResponse;

export declare namespace AgentHoldAudioConfig {
  export interface Raw {
    audio_path: string;
    audio_url: string;
    original_filename: string;
    duration_secs: number;
    size_bytes: number;
  }
}

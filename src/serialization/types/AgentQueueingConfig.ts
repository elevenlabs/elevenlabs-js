import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentQueueingConfigRequest,
  agentQueueingConfigResponse,
} from '../../api/types/AgentQueueingConfig';
import type { AgentHoldAudioConfig } from './AgentHoldAudioConfig';

export const AgentQueueingConfig: core.serialization.Schema<
  AgentQueueingConfig.Raw,
  ElevenLabs.AgentQueueingConfig
> = agentQueueingConfigResponse;

export declare namespace AgentQueueingConfig {
  export interface Raw {
    enabled?: boolean | null;
    wait_timeout_seconds?: number | null;
    hold_audio?: AgentHoldAudioConfig.Raw | null;
  }
}

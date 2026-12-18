import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentCallLimitsRequest, agentCallLimitsResponse } from '../../api/types/AgentCallLimits';

export const AgentCallLimits: core.serialization.Schema<
  AgentCallLimits.Raw,
  ElevenLabs.AgentCallLimits
> = agentCallLimitsResponse;

export declare namespace AgentCallLimits {
  export interface Raw {
    agent_concurrency_limit?: number | null;
    daily_limit?: number | null;
    bursting_enabled?: boolean | null;
  }
}

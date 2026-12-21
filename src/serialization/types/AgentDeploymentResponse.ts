import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentDeploymentResponseRequest,
  agentDeploymentResponseResponse,
} from '../../api/types/AgentDeploymentResponse';

export const AgentDeploymentResponse: core.serialization.Schema<
  AgentDeploymentResponse.Raw,
  ElevenLabs.AgentDeploymentResponse
> = agentDeploymentResponseResponse;

export declare namespace AgentDeploymentResponse {
  export interface Raw {
    traffic_percentage_branch_id_map?: Record<string, number> | null;
  }
}

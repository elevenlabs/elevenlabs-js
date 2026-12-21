import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentDeploymentRequestRequest,
  agentDeploymentRequestResponse,
} from '../../api/types/AgentDeploymentRequest';
import type { AgentDeploymentRequestItem } from './AgentDeploymentRequestItem';

export const AgentDeploymentRequest: core.serialization.Schema<
  AgentDeploymentRequest.Raw,
  ElevenLabs.AgentDeploymentRequest
> = agentDeploymentRequestResponse;

export declare namespace AgentDeploymentRequest {
  export interface Raw {
    requests: AgentDeploymentRequestItem.Raw[];
  }
}

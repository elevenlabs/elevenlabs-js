import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentDeploymentRequestItemRequest,
  agentDeploymentRequestItemResponse,
} from '../../api/types/AgentDeploymentRequestItem';
import type { AgentDeploymentPercentageStrategy } from './AgentDeploymentPercentageStrategy';

export const AgentDeploymentRequestItem: core.serialization.Schema<
  AgentDeploymentRequestItem.Raw,
  ElevenLabs.AgentDeploymentRequestItem
> = agentDeploymentRequestItemResponse;

export declare namespace AgentDeploymentRequestItem {
  export interface Raw {
    branch_id: string;
    deployment_strategy: AgentDeploymentPercentageStrategy.Raw;
  }
}

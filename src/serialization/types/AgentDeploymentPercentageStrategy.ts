import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentDeploymentPercentageStrategyRequest,
  agentDeploymentPercentageStrategyResponse,
} from '../../api/types/AgentDeploymentPercentageStrategy';
import type { AgentDeploymentPercentageStrategyType } from './AgentDeploymentPercentageStrategyType';

export const AgentDeploymentPercentageStrategy: core.serialization.Schema<
  AgentDeploymentPercentageStrategy.Raw,
  ElevenLabs.AgentDeploymentPercentageStrategy
> = agentDeploymentPercentageStrategyResponse;

export declare namespace AgentDeploymentPercentageStrategy {
  export interface Raw {
    type?: AgentDeploymentPercentageStrategyType.Raw | null;
    traffic_percentage: number;
  }
}

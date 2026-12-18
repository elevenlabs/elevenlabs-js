import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentDeploymentPercentageStrategyType } from '../../api/types/AgentDeploymentPercentageStrategyType';

export const AgentDeploymentPercentageStrategyType: core.serialization.Schema<
  AgentDeploymentPercentageStrategyType.Raw,
  ElevenLabs.AgentDeploymentPercentageStrategyType
> = agentDeploymentPercentageStrategyType;

export declare namespace AgentDeploymentPercentageStrategyType {
  export type Raw = 'percentage';
}

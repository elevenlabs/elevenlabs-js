import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentDeploymentSource } from '../../api/types/AgentDeploymentSource';

export const AgentDeploymentSource: core.serialization.Schema<
  AgentDeploymentSource.Raw,
  ElevenLabs.AgentDeploymentSource
> = agentDeploymentSource;

export declare namespace AgentDeploymentSource {
  export type Raw = 'manual' | 'branch_merge' | 'duplicate';
}

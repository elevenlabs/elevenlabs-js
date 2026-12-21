import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentDeploymentHistoryItem } from '../../api/types/AgentDeploymentHistoryItem';
import type { AgentDeploymentHistoryItem } from './AgentDeploymentHistoryItem';

export const AgentDeploymentHistory: core.serialization.Schema<
  AgentDeploymentHistory.Raw,
  ElevenLabs.AgentDeploymentHistory
> = core.serialization.list(core.serialization.lazy(() => agentDeploymentHistoryItem));

export declare namespace AgentDeploymentHistory {
  export type Raw = AgentDeploymentHistoryItem.Raw[];
}

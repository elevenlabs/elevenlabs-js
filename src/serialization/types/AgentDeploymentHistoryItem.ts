import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentDeploymentHistoryItemRequest,
  agentDeploymentHistoryItemResponse,
} from '../../api/types/AgentDeploymentHistoryItem';
import type { AgentDeploymentSource } from './AgentDeploymentSource';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentDeploymentHistoryItem: core.serialization.Schema<
  AgentDeploymentHistoryItem.Raw,
  ElevenLabs.AgentDeploymentHistoryItem
> = agentDeploymentHistoryItemResponse;

export declare namespace AgentDeploymentHistoryItem {
  export interface Raw {
    id: string;
    traffic_percentage_branch_id_map?: Record<string, number> | null;
    deployed_at_unix_secs: number;
    is_active: boolean;
    source?: AgentDeploymentSource.Raw | null;
    access_info?: ResourceAccessInfo.Raw | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listResponseAgentDeploymentHistoryItemRequest,
  listResponseAgentDeploymentHistoryItemResponse,
} from '../../api/types/ListResponseAgentDeploymentHistoryItem';
import type { AgentDeploymentHistoryItem } from './AgentDeploymentHistoryItem';
import type { ListResponseMeta } from './ListResponseMeta';

export const ListResponseAgentDeploymentHistoryItem: core.serialization.Schema<
  ListResponseAgentDeploymentHistoryItem.Raw,
  ElevenLabs.ListResponseAgentDeploymentHistoryItem
> = listResponseAgentDeploymentHistoryItemResponse;

export declare namespace ListResponseAgentDeploymentHistoryItem {
  export interface Raw {
    meta?: ListResponseMeta.Raw | null;
    results: AgentDeploymentHistoryItem.Raw[];
  }
}

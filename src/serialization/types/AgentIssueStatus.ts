import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentIssueStatus } from '../../api/types/AgentIssueStatus';

export const AgentIssueStatus: core.serialization.Schema<
  AgentIssueStatus.Raw,
  ElevenLabs.AgentIssueStatus
> = agentIssueStatus;

export declare namespace AgentIssueStatus {
  export type Raw = 'open' | 'in_progress' | 'resolved' | 'cancelled' | 'merged';
}

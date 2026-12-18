import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentIssueSource } from '../../api/types/AgentIssueSource';

export const AgentIssueSource: core.serialization.Schema<
  AgentIssueSource.Raw,
  ElevenLabs.AgentIssueSource
> = agentIssueSource;

export declare namespace AgentIssueSource {
  export type Raw = 'qa' | 'agent' | 'manual';
}

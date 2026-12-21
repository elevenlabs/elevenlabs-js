import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMergeProposalResponseOutcomeRequest,
  agentMergeProposalResponseOutcomeResponse,
} from '../../api/types/AgentMergeProposalResponseOutcome';
import type { ClosedOutcome as _ClosedOutcome } from './ClosedOutcome';
import type { MergedOutcome as _MergedOutcome } from './MergedOutcome';
import type { OpenOutcome as _OpenOutcome } from './OpenOutcome';

export const AgentMergeProposalResponseOutcome: core.serialization.Schema<
  AgentMergeProposalResponseOutcome.Raw,
  ElevenLabs.AgentMergeProposalResponseOutcome
> = agentMergeProposalResponseOutcomeResponse;

export declare namespace AgentMergeProposalResponseOutcome {
  export type Raw =
    | AgentMergeProposalResponseOutcome.Open
    | AgentMergeProposalResponseOutcome.Merged
    | AgentMergeProposalResponseOutcome.Closed;

  export interface Open extends _OpenOutcome.Raw {
    status: 'open';
  }
  export interface Merged extends _MergedOutcome.Raw {
    status: 'merged';
  }
  export interface Closed extends _ClosedOutcome.Raw {
    status: 'closed';
  }
}

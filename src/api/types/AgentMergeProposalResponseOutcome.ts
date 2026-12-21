import * as core from '../../core';
import { OpenOutcome as _OpenOutcome, openOutcome } from './OpenOutcome';
import { MergedOutcome as _MergedOutcome, mergedOutcome } from './MergedOutcome';
import { ClosedOutcome as _ClosedOutcome, closedOutcome } from './ClosedOutcome';

export type AgentMergeProposalResponseOutcome =
  | AgentMergeProposalResponseOutcome.Open
  | AgentMergeProposalResponseOutcome.Merged
  | AgentMergeProposalResponseOutcome.Closed;

export namespace AgentMergeProposalResponseOutcome {
  export interface Open extends _OpenOutcome {
    status: 'open';
  }
  export interface Merged extends _MergedOutcome {
    status: 'merged';
  }
  export interface Closed extends _ClosedOutcome {
    status: 'closed';
  }
}

export const agentMergeProposalResponseOutcome: core.serialization.Schema<
  any,
  AgentMergeProposalResponseOutcome
> = core.serialization.union(core.serialization.discriminant('status', 'status'), {
  open: core.serialization.lazyObject(
    () => openOutcome as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  merged: core.serialization.lazyObject(
    () => mergedOutcome as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  closed: core.serialization.lazyObject(
    () => closedOutcome as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentMergeProposalResponseOutcomeResponse = agentMergeProposalResponseOutcome;
export const agentMergeProposalResponseOutcomeRequest = agentMergeProposalResponseOutcome;

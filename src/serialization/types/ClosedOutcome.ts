import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closedOutcomeRequest, closedOutcomeResponse } from '../../api/types/ClosedOutcome';
import type { MergeProposalCloseReason } from './MergeProposalCloseReason';

export const ClosedOutcome: core.serialization.Schema<ClosedOutcome.Raw, ElevenLabs.ClosedOutcome> =
  closedOutcomeResponse;

export declare namespace ClosedOutcome {
  export interface Raw {
    reason: MergeProposalCloseReason.Raw;
    at: number;
    by_user_id: string | null;
  }
}

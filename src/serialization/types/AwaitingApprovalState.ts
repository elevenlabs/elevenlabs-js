import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { awaitingApprovalState } from '../../api/types/AwaitingApprovalState';

export const AwaitingApprovalState: core.serialization.Schema<
  AwaitingApprovalState.Raw,
  ElevenLabs.AwaitingApprovalState
> = awaitingApprovalState;

export declare namespace AwaitingApprovalState {
  export type Raw = 'awaiting_approval';
}

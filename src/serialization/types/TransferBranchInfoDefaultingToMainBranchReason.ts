import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferBranchInfoDefaultingToMainBranchReason } from '../../api/types/TransferBranchInfoDefaultingToMainBranchReason';

export const TransferBranchInfoDefaultingToMainBranchReason: core.serialization.Schema<
  TransferBranchInfoDefaultingToMainBranchReason.Raw,
  ElevenLabs.TransferBranchInfoDefaultingToMainBranchReason
> = transferBranchInfoDefaultingToMainBranchReason;

export declare namespace TransferBranchInfoDefaultingToMainBranchReason {
  export type Raw = 'defaulting_to_main';
}

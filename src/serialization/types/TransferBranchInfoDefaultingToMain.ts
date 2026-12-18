import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferBranchInfoDefaultingToMainRequest,
  transferBranchInfoDefaultingToMainResponse,
} from '../../api/types/TransferBranchInfoDefaultingToMain';
import type { TransferBranchInfoDefaultingToMainBranchReason } from './TransferBranchInfoDefaultingToMainBranchReason';

export const TransferBranchInfoDefaultingToMain: core.serialization.Schema<
  TransferBranchInfoDefaultingToMain.Raw,
  ElevenLabs.TransferBranchInfoDefaultingToMain
> = transferBranchInfoDefaultingToMainResponse as unknown as core.serialization.Schema<
  TransferBranchInfoDefaultingToMain.Raw,
  ElevenLabs.TransferBranchInfoDefaultingToMain
>;

export declare namespace TransferBranchInfoDefaultingToMain {
  export interface Raw {
    branch_reason: TransferBranchInfoDefaultingToMainBranchReason.Raw;
    branch_id: string;
  }
}

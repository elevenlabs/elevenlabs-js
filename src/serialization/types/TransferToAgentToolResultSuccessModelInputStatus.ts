import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToAgentToolResultSuccessModelInputStatus } from '../../api/types/TransferToAgentToolResultSuccessModelInputStatus';

export const TransferToAgentToolResultSuccessModelInputStatus: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelInputStatus.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelInputStatus
> = transferToAgentToolResultSuccessModelInputStatus;

export declare namespace TransferToAgentToolResultSuccessModelInputStatus {
  export type Raw = 'success';
}

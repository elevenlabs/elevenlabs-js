import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToAgentToolResultSuccessModelOutputStatus } from '../../api/types/TransferToAgentToolResultSuccessModelOutputStatus';

export const TransferToAgentToolResultSuccessModelOutputStatus: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelOutputStatus.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelOutputStatus
> = transferToAgentToolResultSuccessModelOutputStatus;

export declare namespace TransferToAgentToolResultSuccessModelOutputStatus {
  export type Raw = 'success';
}

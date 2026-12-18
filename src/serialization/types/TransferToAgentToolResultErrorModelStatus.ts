import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToAgentToolResultErrorModelStatus } from '../../api/types/TransferToAgentToolResultErrorModelStatus';

export const TransferToAgentToolResultErrorModelStatus: core.serialization.Schema<
  TransferToAgentToolResultErrorModelStatus.Raw,
  ElevenLabs.TransferToAgentToolResultErrorModelStatus
> = transferToAgentToolResultErrorModelStatus;

export declare namespace TransferToAgentToolResultErrorModelStatus {
  export type Raw = 'error';
}

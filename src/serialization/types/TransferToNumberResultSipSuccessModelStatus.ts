import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToNumberResultSipSuccessModelStatus } from '../../api/types/TransferToNumberResultSipSuccessModelStatus';

export const TransferToNumberResultSipSuccessModelStatus: core.serialization.Schema<
  TransferToNumberResultSipSuccessModelStatus.Raw,
  ElevenLabs.TransferToNumberResultSipSuccessModelStatus
> = transferToNumberResultSipSuccessModelStatus;

export declare namespace TransferToNumberResultSipSuccessModelStatus {
  export type Raw = 'success';
}

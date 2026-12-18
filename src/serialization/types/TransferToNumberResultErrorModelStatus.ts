import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToNumberResultErrorModelStatus } from '../../api/types/TransferToNumberResultErrorModelStatus';

export const TransferToNumberResultErrorModelStatus: core.serialization.Schema<
  TransferToNumberResultErrorModelStatus.Raw,
  ElevenLabs.TransferToNumberResultErrorModelStatus
> = transferToNumberResultErrorModelStatus;

export declare namespace TransferToNumberResultErrorModelStatus {
  export type Raw = 'error';
}

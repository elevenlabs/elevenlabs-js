import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToNumberResultExotelSuccessModelStatus } from '../../api/types/TransferToNumberResultExotelSuccessModelStatus';

export const TransferToNumberResultExotelSuccessModelStatus: core.serialization.Schema<
  TransferToNumberResultExotelSuccessModelStatus.Raw,
  ElevenLabs.TransferToNumberResultExotelSuccessModelStatus
> = transferToNumberResultExotelSuccessModelStatus;

export declare namespace TransferToNumberResultExotelSuccessModelStatus {
  export type Raw = 'success';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToNumberResultAmazonConnectSuccessModelStatus } from '../../api/types/TransferToNumberResultAmazonConnectSuccessModelStatus';

export const TransferToNumberResultAmazonConnectSuccessModelStatus: core.serialization.Schema<
  TransferToNumberResultAmazonConnectSuccessModelStatus.Raw,
  ElevenLabs.TransferToNumberResultAmazonConnectSuccessModelStatus
> = transferToNumberResultAmazonConnectSuccessModelStatus;

export declare namespace TransferToNumberResultAmazonConnectSuccessModelStatus {
  export type Raw = 'success';
}

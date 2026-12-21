import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberResultAmazonConnectSuccessModelRequest,
  transferToNumberResultAmazonConnectSuccessModelResponse,
} from '../../api/types/TransferToNumberResultAmazonConnectSuccessModel';
import type { TransferToNumberResultAmazonConnectSuccessModelStatus } from './TransferToNumberResultAmazonConnectSuccessModelStatus';

export const TransferToNumberResultAmazonConnectSuccessModel: core.serialization.Schema<
  TransferToNumberResultAmazonConnectSuccessModel.Raw,
  ElevenLabs.TransferToNumberResultAmazonConnectSuccessModel
> = transferToNumberResultAmazonConnectSuccessModelResponse;

export declare namespace TransferToNumberResultAmazonConnectSuccessModel {
  export interface Raw {
    status?: TransferToNumberResultAmazonConnectSuccessModelStatus.Raw | null;
    reason?: string | null;
    client_message?: string | null;
    note?: string | null;
  }
}

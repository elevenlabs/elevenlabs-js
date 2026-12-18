import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferToNumberResultTwilioSuccessModelStatus } from '../../api/types/TransferToNumberResultTwilioSuccessModelStatus';

export const TransferToNumberResultTwilioSuccessModelStatus: core.serialization.Schema<
  TransferToNumberResultTwilioSuccessModelStatus.Raw,
  ElevenLabs.TransferToNumberResultTwilioSuccessModelStatus
> = transferToNumberResultTwilioSuccessModelStatus;

export declare namespace TransferToNumberResultTwilioSuccessModelStatus {
  export type Raw = 'success';
}

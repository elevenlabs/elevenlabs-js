import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberResultTwilioSuccessModelRequest,
  transferToNumberResultTwilioSuccessModelResponse,
} from '../../api/types/TransferToNumberResultTwilioSuccessModel';
import type { TransferToNumberResultTwilioSuccessModelStatus } from './TransferToNumberResultTwilioSuccessModelStatus';

export const TransferToNumberResultTwilioSuccessModel: core.serialization.Schema<
  TransferToNumberResultTwilioSuccessModel.Raw,
  ElevenLabs.TransferToNumberResultTwilioSuccessModel
> = transferToNumberResultTwilioSuccessModelResponse;

export declare namespace TransferToNumberResultTwilioSuccessModel {
  export interface Raw {
    status?: TransferToNumberResultTwilioSuccessModelStatus.Raw | null;
    transfer_number: string;
    reason?: string | null;
    client_message?: string | null;
    agent_message: string;
    conference_name: string;
    post_dial_digits?: string | null;
    note?: string | null;
  }
}

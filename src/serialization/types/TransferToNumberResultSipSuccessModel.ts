import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberResultSipSuccessModelRequest,
  transferToNumberResultSipSuccessModelResponse,
} from '../../api/types/TransferToNumberResultSipSuccessModel';
import type { TransferToNumberResultSipSuccessModelStatus } from './TransferToNumberResultSipSuccessModelStatus';

export const TransferToNumberResultSipSuccessModel: core.serialization.Schema<
  TransferToNumberResultSipSuccessModel.Raw,
  ElevenLabs.TransferToNumberResultSipSuccessModel
> = transferToNumberResultSipSuccessModelResponse;

export declare namespace TransferToNumberResultSipSuccessModel {
  export interface Raw {
    status?: TransferToNumberResultSipSuccessModelStatus.Raw | null;
    transfer_number: string;
    reason?: string | null;
    note?: string | null;
    conference_transfer_sip_call_id?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberResultExotelSuccessModelRequest,
  transferToNumberResultExotelSuccessModelResponse,
} from '../../api/types/TransferToNumberResultExotelSuccessModel';
import type { TransferToNumberResultExotelSuccessModelStatus } from './TransferToNumberResultExotelSuccessModelStatus';

export const TransferToNumberResultExotelSuccessModel: core.serialization.Schema<
  TransferToNumberResultExotelSuccessModel.Raw,
  ElevenLabs.TransferToNumberResultExotelSuccessModel
> = transferToNumberResultExotelSuccessModelResponse;

export declare namespace TransferToNumberResultExotelSuccessModel {
  export interface Raw {
    status?: TransferToNumberResultExotelSuccessModelStatus.Raw | null;
    transfer_number: string;
    reason?: string | null;
    agent_message?: string | null;
    note?: string | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberResultErrorModelRequest,
  transferToNumberResultErrorModelResponse,
} from '../../api/types/TransferToNumberResultErrorModel';
import type { TransferToNumberResultErrorModelStatus } from './TransferToNumberResultErrorModelStatus';

export const TransferToNumberResultErrorModel: core.serialization.Schema<
  TransferToNumberResultErrorModel.Raw,
  ElevenLabs.TransferToNumberResultErrorModel
> = transferToNumberResultErrorModelResponse;

export declare namespace TransferToNumberResultErrorModel {
  export interface Raw {
    status?: TransferToNumberResultErrorModelStatus.Raw | null;
    error: string;
    details?: string | null;
    conference_transfer_sip_call_id?: string | null;
  }
}

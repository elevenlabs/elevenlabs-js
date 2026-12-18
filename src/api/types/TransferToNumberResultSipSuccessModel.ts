import * as core from '../../core';
import {
  TransferToNumberResultSipSuccessModelStatus,
  transferToNumberResultSipSuccessModelStatus,
} from './TransferToNumberResultSipSuccessModelStatus';

export interface TransferToNumberResultSipSuccessModel {
  status?: TransferToNumberResultSipSuccessModelStatus;
  transferNumber: string;
  reason?: string;
  note?: string;
  conferenceTransferSipCallId?: string;
}
/**
 * zurg schema for the TransferToNumberResultSipSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberResultSipSuccessModel: core.serialization.Schema<
  any,
  TransferToNumberResultSipSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => transferToNumberResultSipSuccessModelStatus).optional(),
  transferNumber: core.serialization.property('transfer_number', core.serialization.string()),
  reason: core.serialization.string().optional(),
  note: core.serialization.string().optional(),
  conferenceTransferSipCallId: core.serialization.property(
    'conference_transfer_sip_call_id',
    core.serialization.string().optional(),
  ),
});
export const transferToNumberResultSipSuccessModelResponse = transferToNumberResultSipSuccessModel;
export const transferToNumberResultSipSuccessModelRequest = transferToNumberResultSipSuccessModel;

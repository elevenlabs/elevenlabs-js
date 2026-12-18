import * as core from '../../core';
import {
  TransferToNumberResultErrorModelStatus,
  transferToNumberResultErrorModelStatus,
} from './TransferToNumberResultErrorModelStatus';

export interface TransferToNumberResultErrorModel {
  status?: TransferToNumberResultErrorModelStatus;
  error: string;
  details?: string;
  conferenceTransferSipCallId?: string;
}
/**
 * zurg schema for the TransferToNumberResultErrorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberResultErrorModel: core.serialization.Schema<
  any,
  TransferToNumberResultErrorModel
> = core.serialization.object({
  status: core.serialization.lazy(() => transferToNumberResultErrorModelStatus).optional(),
  error: core.serialization.string(),
  details: core.serialization.string().optional(),
  conferenceTransferSipCallId: core.serialization.property(
    'conference_transfer_sip_call_id',
    core.serialization.string().optional(),
  ),
});
export const transferToNumberResultErrorModelResponse = transferToNumberResultErrorModel;
export const transferToNumberResultErrorModelRequest = transferToNumberResultErrorModel;

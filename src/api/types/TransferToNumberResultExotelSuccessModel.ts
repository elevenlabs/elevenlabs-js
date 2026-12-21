import * as core from '../../core';
import {
  TransferToNumberResultExotelSuccessModelStatus,
  transferToNumberResultExotelSuccessModelStatus,
} from './TransferToNumberResultExotelSuccessModelStatus';

export interface TransferToNumberResultExotelSuccessModel {
  status?: TransferToNumberResultExotelSuccessModelStatus;
  transferNumber: string;
  reason?: string;
  agentMessage?: string;
  note?: string;
}
/**
 * zurg schema for the TransferToNumberResultExotelSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberResultExotelSuccessModel: core.serialization.Schema<
  any,
  TransferToNumberResultExotelSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => transferToNumberResultExotelSuccessModelStatus).optional(),
  transferNumber: core.serialization.property('transfer_number', core.serialization.string()),
  reason: core.serialization.string().optional(),
  agentMessage: core.serialization.property(
    'agent_message',
    core.serialization.string().optional(),
  ),
  note: core.serialization.string().optional(),
});
export const transferToNumberResultExotelSuccessModelResponse =
  transferToNumberResultExotelSuccessModel;
export const transferToNumberResultExotelSuccessModelRequest =
  transferToNumberResultExotelSuccessModel;

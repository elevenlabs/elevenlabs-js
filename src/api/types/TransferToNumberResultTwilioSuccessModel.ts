import * as core from '../../core';
import {
  TransferToNumberResultTwilioSuccessModelStatus,
  transferToNumberResultTwilioSuccessModelStatus,
} from './TransferToNumberResultTwilioSuccessModelStatus';

export interface TransferToNumberResultTwilioSuccessModel {
  status?: TransferToNumberResultTwilioSuccessModelStatus;
  transferNumber: string;
  reason?: string;
  clientMessage?: string;
  agentMessage: string;
  conferenceName: string;
  postDialDigits?: string;
  note?: string;
}
/**
 * zurg schema for the TransferToNumberResultTwilioSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberResultTwilioSuccessModel: core.serialization.Schema<
  any,
  TransferToNumberResultTwilioSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => transferToNumberResultTwilioSuccessModelStatus).optional(),
  transferNumber: core.serialization.property('transfer_number', core.serialization.string()),
  reason: core.serialization.string().optional(),
  clientMessage: core.serialization.property(
    'client_message',
    core.serialization.string().optional(),
  ),
  agentMessage: core.serialization.property('agent_message', core.serialization.string()),
  conferenceName: core.serialization.property('conference_name', core.serialization.string()),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.string().optional(),
  ),
  note: core.serialization.string().optional(),
});
export const transferToNumberResultTwilioSuccessModelResponse =
  transferToNumberResultTwilioSuccessModel;
export const transferToNumberResultTwilioSuccessModelRequest =
  transferToNumberResultTwilioSuccessModel;

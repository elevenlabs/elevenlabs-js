import * as core from '../../core';
import {
  TransferToNumberResultAmazonConnectSuccessModelStatus,
  transferToNumberResultAmazonConnectSuccessModelStatus,
} from './TransferToNumberResultAmazonConnectSuccessModelStatus';

export interface TransferToNumberResultAmazonConnectSuccessModel {
  status?: TransferToNumberResultAmazonConnectSuccessModelStatus;
  /** Why the agent escalated, as sent to Amazon Connect with the Escalate outcome. */
  reason?: string;
  /** Message spoken to the caller before the session was handed back to Amazon Connect. */
  clientMessage?: string;
  /** Set when the agent echoed an invalid option and the only configured one was used. */
  note?: string;
}
/**
 * zurg schema for the TransferToNumberResultAmazonConnectSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberResultAmazonConnectSuccessModel: core.serialization.Schema<
  any,
  TransferToNumberResultAmazonConnectSuccessModel
> = core.serialization.object({
  status: core.serialization
    .lazy(() => transferToNumberResultAmazonConnectSuccessModelStatus)
    .optional(),
  reason: core.serialization.string().optional(),
  clientMessage: core.serialization.property(
    'client_message',
    core.serialization.string().optional(),
  ),
  note: core.serialization.string().optional(),
});
export const transferToNumberResultAmazonConnectSuccessModelResponse =
  transferToNumberResultAmazonConnectSuccessModel;
export const transferToNumberResultAmazonConnectSuccessModelRequest =
  transferToNumberResultAmazonConnectSuccessModel;

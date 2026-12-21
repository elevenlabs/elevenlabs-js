import * as core from '../../core';
import {
  TransferToAgentToolResultErrorModelStatus,
  transferToAgentToolResultErrorModelStatus,
} from './TransferToAgentToolResultErrorModelStatus';

export interface TransferToAgentToolResultErrorModel {
  status?: TransferToAgentToolResultErrorModelStatus;
  fromAgent: string;
  error: string;
}
/**
 * zurg schema for the TransferToAgentToolResultErrorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToAgentToolResultErrorModel: core.serialization.Schema<
  any,
  TransferToAgentToolResultErrorModel
> = core.serialization.object({
  status: core.serialization.lazy(() => transferToAgentToolResultErrorModelStatus).optional(),
  fromAgent: core.serialization.property('from_agent', core.serialization.string()),
  error: core.serialization.string(),
});
export const transferToAgentToolResultErrorModelResponse = transferToAgentToolResultErrorModel;
export const transferToAgentToolResultErrorModelRequest = transferToAgentToolResultErrorModel;

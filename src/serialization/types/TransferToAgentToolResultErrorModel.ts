import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolResultErrorModelRequest,
  transferToAgentToolResultErrorModelResponse,
} from '../../api/types/TransferToAgentToolResultErrorModel';
import type { TransferToAgentToolResultErrorModelStatus } from './TransferToAgentToolResultErrorModelStatus';

export const TransferToAgentToolResultErrorModel: core.serialization.Schema<
  TransferToAgentToolResultErrorModel.Raw,
  ElevenLabs.TransferToAgentToolResultErrorModel
> = transferToAgentToolResultErrorModelResponse;

export declare namespace TransferToAgentToolResultErrorModel {
  export interface Raw {
    status?: TransferToAgentToolResultErrorModelStatus.Raw | null;
    from_agent: string;
    error: string;
  }
}

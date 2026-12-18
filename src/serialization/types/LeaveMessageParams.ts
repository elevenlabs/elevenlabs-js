import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  leaveMessageParamsRequest,
  leaveMessageParamsResponse,
} from '../../api/types/LeaveMessageParams';
import type { LeaveMessageParamsSmbToolType } from './LeaveMessageParamsSmbToolType';

export const LeaveMessageParams: core.serialization.Schema<
  LeaveMessageParams.Raw,
  ElevenLabs.LeaveMessageParams
> = leaveMessageParamsResponse;

export declare namespace LeaveMessageParams {
  export interface Raw {
    smb_tool_type?: LeaveMessageParamsSmbToolType.Raw | null;
  }
}

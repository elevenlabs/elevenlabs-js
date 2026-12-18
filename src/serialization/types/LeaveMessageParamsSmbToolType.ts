import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { leaveMessageParamsSmbToolType } from '../../api/types/LeaveMessageParamsSmbToolType';

export const LeaveMessageParamsSmbToolType: core.serialization.Schema<
  LeaveMessageParamsSmbToolType.Raw,
  ElevenLabs.LeaveMessageParamsSmbToolType
> = leaveMessageParamsSmbToolType;

export declare namespace LeaveMessageParamsSmbToolType {
  export type Raw = 'leave_message';
}

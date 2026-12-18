import * as core from '../../core';

export const LeaveMessageParamsSmbToolType = {
  LeaveMessage: 'leave_message',
} as const;

export type LeaveMessageParamsSmbToolType =
  (typeof LeaveMessageParamsSmbToolType)[keyof typeof LeaveMessageParamsSmbToolType];

export const leaveMessageParamsSmbToolType: core.serialization.Schema<
  any,
  LeaveMessageParamsSmbToolType
> = core.serialization.stringLiteral('leave_message');

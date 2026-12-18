import * as core from '../../core';

export const OptOutSmsReminderParamsSmbToolType = {
  OptOutSmsReminder: 'opt_out_sms_reminder',
} as const;

export type OptOutSmsReminderParamsSmbToolType =
  (typeof OptOutSmsReminderParamsSmbToolType)[keyof typeof OptOutSmsReminderParamsSmbToolType];

export const optOutSmsReminderParamsSmbToolType: core.serialization.Schema<
  any,
  OptOutSmsReminderParamsSmbToolType
> = core.serialization.stringLiteral('opt_out_sms_reminder');

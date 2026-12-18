import * as core from '../../core';

export const OptInSmsReminderParamsSmbToolType = {
  OptInSmsReminder: 'opt_in_sms_reminder',
} as const;

export type OptInSmsReminderParamsSmbToolType =
  (typeof OptInSmsReminderParamsSmbToolType)[keyof typeof OptInSmsReminderParamsSmbToolType];

export const optInSmsReminderParamsSmbToolType: core.serialization.Schema<
  any,
  OptInSmsReminderParamsSmbToolType
> = core.serialization.stringLiteral('opt_in_sms_reminder');

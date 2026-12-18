import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { optOutSmsReminderParamsSmbToolType } from '../../api/types/OptOutSmsReminderParamsSmbToolType';

export const OptOutSmsReminderParamsSmbToolType: core.serialization.Schema<
  OptOutSmsReminderParamsSmbToolType.Raw,
  ElevenLabs.OptOutSmsReminderParamsSmbToolType
> = optOutSmsReminderParamsSmbToolType;

export declare namespace OptOutSmsReminderParamsSmbToolType {
  export type Raw = 'opt_out_sms_reminder';
}

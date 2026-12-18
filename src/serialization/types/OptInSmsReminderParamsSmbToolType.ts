import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { optInSmsReminderParamsSmbToolType } from '../../api/types/OptInSmsReminderParamsSmbToolType';

export const OptInSmsReminderParamsSmbToolType: core.serialization.Schema<
  OptInSmsReminderParamsSmbToolType.Raw,
  ElevenLabs.OptInSmsReminderParamsSmbToolType
> = optInSmsReminderParamsSmbToolType;

export declare namespace OptInSmsReminderParamsSmbToolType {
  export type Raw = 'opt_in_sms_reminder';
}

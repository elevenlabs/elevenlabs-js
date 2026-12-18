import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  optOutSmsReminderParamsRequest,
  optOutSmsReminderParamsResponse,
} from '../../api/types/OptOutSmsReminderParams';
import type { OptOutSmsReminderParamsSmbToolType } from './OptOutSmsReminderParamsSmbToolType';

export const OptOutSmsReminderParams: core.serialization.Schema<
  OptOutSmsReminderParams.Raw,
  ElevenLabs.OptOutSmsReminderParams
> = optOutSmsReminderParamsResponse;

export declare namespace OptOutSmsReminderParams {
  export interface Raw {
    smb_tool_type?: OptOutSmsReminderParamsSmbToolType.Raw | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  optInSmsReminderParamsRequest,
  optInSmsReminderParamsResponse,
} from '../../api/types/OptInSmsReminderParams';
import type { OptInSmsReminderParamsSmbToolType } from './OptInSmsReminderParamsSmbToolType';

export const OptInSmsReminderParams: core.serialization.Schema<
  OptInSmsReminderParams.Raw,
  ElevenLabs.OptInSmsReminderParams
> = optInSmsReminderParamsResponse;

export declare namespace OptInSmsReminderParams {
  export interface Raw {
    smb_tool_type?: OptInSmsReminderParamsSmbToolType.Raw | null;
  }
}
